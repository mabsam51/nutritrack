// Historical evidence is not a food. It cannot be selected, reactivated or exchanged.
import {validIngredientBase,calculate,parseQuantity,createSnapshot} from './diary-data.js';
import {equal} from './snapshot-equality.js';

const prefix='deletedFood:';
export const historyKey=id=>prefix+id;
export const isHistory=row=>typeof row.id==='string'&&row.id.startsWith(prefix);
const named=x=>typeof x==='string'&&!!x.trim();
const exact=(x,fields)=>x&&Object.keys(x).length===fields.length&&fields.every(k=>Object.hasOwn(x,k));
const version=n=>Number.isSafeInteger(n)&&n>0;
const valid=s=>validIngredientBase(s)&&named(s.foodId)&&named(s.nutrientId)&&named(s.name);
export function validHistory(row){
 const v=row.value;
 return isHistory(row)&&named(row.id.slice(prefix.length))&&exact(v,['code','name','bases','pictures'])&&
  named(v.name)&&/^LM\d+$/.test(v.code)&&Array.isArray(v.pictures)&&v.pictures.every(named)&&
  new Set(v.pictures).size===v.pictures.length&&Array.isArray(v.bases)&&v.bases.every(item=>
   exact(item,['snapshot','version'])&&valid(item.snapshot)&&historyKey(item.snapshot.foodId)===row.id&&
   (item.version===null||version(item.version)));
}
export function historyOwners(settings){
 return settings.filter(isHistory).map(row=>({id:row.id.slice(prefix.length),name:row.value.name,code:row.value.code}));
}
export function provenIngredient(data,s){
 const row=data.settings?.find(x=>x.id===historyKey(s.foodId));
 return row&&validHistory(row)&&row.value.bases.some(x=>equal(x.snapshot,s));
}
export function checkHistory(data,source=7){
 const index=new Map(data.images.map(x=>[x.id,x]));
 const owners=new Set(data.foods.map(f=>f.id)),codes=new Set(data.foods.map(f=>f.code));
 const protectedIds=new Set();
 const settings=new Map(data.settings.map(s=>[s.id,s.value]));
 for(const row of data.settings.filter(isHistory)){
  const id=row.id.slice(prefix.length),v=row.value;
  if(![7,8].includes(source)||!validHistory(row)||owners.has(id)||codes.has(v.code)||
    !(Number(v.code.slice(2))<=settings.get('foodCounter')))throw Error('Ungültiger Herkunftsnachweis für gelöschtes Produkt.');
  codes.add(v.code);
  for(const item of v.bases){
   if(item.version!==null&&!(item.version<=settings.get('nutrientVersion:'+id))||
     item.snapshot.productImageId!=null&&!v.pictures.includes(item.snapshot.productImageId))
    throw Error('Historische Grundlage nicht nachvollziehbar: '+v.name);
  }
  for(const key of v.pictures){
   const image=index.get(key),prev=index.get(image?.previousImageId);
   if(!image||image.foodId!==id||image.type!=='PROD'||!(image.blob instanceof Blob&&image.blob.size)||
    !version(image.version)||!(image.version<=settings.get('imageVersion:'+id+':PROD'))||
    image.previousImageId!=null&&(!v.pictures.includes(image.previousImageId)||!(prev?.version<image.version)))
    throw Error('Historische Bildkette nicht nachvollziehbar: '+v.name);
   protectedIds.add(key);
  }
 }
 return protectedIds;
}

export function* usages(data){
 for(const r of [...data.recipes,...data.recipeVersions,...data.preparations]){
  for(const item of r.ingredients??[])yield {item,label:r.name||'Entwurf'};
 }
 for(const day of data.diary)for(const e of day.entries??[]){
  if(e.snapshot.kind==='dish-v1'){
   for(const item of e.snapshot.ingredients)yield {item,label:day.date};
  }else if(!e.snapshot.kind)yield {item:e,label:day.date,diary:true};
 }
}

export function detachProducts(before,after,foods){
 const removed=new Map(foods.map(f=>[f.id,f]));
 const nutrients=new Map(before.nutrients.map(n=>[n.id,n]));
 const pictures=new Map(before.images.map(i=>[i.id,i]));
 const retained=new Set(),evidence=new Map();
 for(const {item,label,diary} of usages(before)){
  const s=item.snapshot,f=removed.get(s.foodId);
  if(!f)continue;
  const n=nutrients.get(s.nutrientId);
  try{
   // Old independent diary records can omit unused weight fields. Never
   // fill them from today's product, or change the stored snapshot.
   const basis=diary?{...s.basis,grams:s.basis.grams??null}:s.basis;
   const source=diary?{...s,basis,portionWeightG:s.portionWeightG??null}:s;
   if(!valid(source))throw Error();
   const amount=diary?item.amount:parseQuantity(item.amount);
   const result=calculate(source,amount,item.unitId);
   if(diary&&!equal(result.calculated,item.calculated))throw Error();
   if(n){
    const original=createSnapshot(f,n);
    if(!version(n.version)||!['blsOrigin','values','additional','basis'].every(k=>equal(source[k],original[k])))throw Error();
   }
  }catch{throw Error('Löschung gesperrt: '+f.name+' · '+label+' – Menge, Einheit oder historische Nährwertgrundlage nicht eindeutig.');}
  if(!evidence.has(f.id))evidence.set(f.id,{code:f.code,name:f.name,bases:[],pictures:[]});
  const proof=evidence.get(f.id);
  if((!diary||s.blsOrigin)&&!proof.bases.some(x=>equal(x.snapshot,s)))proof.bases.push({snapshot:s,version:n?.version??null});
  let id=s.productImageId;
  while(id!=null&&!retained.has(id)){
   const image=pictures.get(id);
   if(!image||image.foodId!==f.id||image.type!=='PROD')throw Error('Fehlende Bildhistorie: '+f.name);
   retained.add(id);proof.pictures.push(id);id=image.previousImageId;
  }
 }
 for(const [id,value] of evidence)if(value.bases.length||value.pictures.length){
  after.settings=[...after.settings,{id:historyKey(id),value}];
 }
 after.images=before.images.filter(i=>!removed.has(i.foodId)||retained.has(i.id));
 checkHistory(after);
}
