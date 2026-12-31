import {verifyTree,isBLS,validBLS} from './bls.js';
import {estimateKind,validEstimateEntry,checkEstimatePhotos} from './estimated-meal-data.js';
import {calendarDate,dayId,emptyDay,localDate,draftKind} from './meal-reference.js';
export {calendarDate,emptyDay,localDate};
import {guardedWrite} from './database.js';
import {captureDefault} from './target-data.js';
export const standard={
 energy_kcal:'Energie (kcal)',energy_kj:'Energie (kJ)',protein_g:'Eiweiß (g)',carbohydrates_g:'Kohlenhydrate (g)',
 fat_g:'Fett (g)',fiber_g:'Ballaststoffe (g)',sugar_g:'Zucker (g)',salt_g:'Salz (g)',polyols_g:'Polyole (g)',
 saturated_fat_g:'Gesättigte Fettsäuren (g)',monounsaturated_fat_g:'Einfach ungesättigte Fettsäuren (g)',
 polyunsaturated_fat_g:'Mehrfach ungesättigte Fettsäuren (g)'
};
const text=value=>typeof value==='string';
const positive=value=>Number.isFinite(value)&&value>0;
const known=value=>Number.isFinite(value)&&value>=0;
const record=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
const only=(value,keys)=>Object.keys(value).every(key=>keys.includes(key));
const plainList=rows=>Object.keys(rows).length===rows.length&&Object.keys(rows).every((key,index)=>key===String(index));
const snapshotKeys=['blsOrigin','productImageId','foodId','nutrientId','name','brand','variant','basis','portionWeightG','units','values','additional'];
const entryKeys=['id','mealId','amount','unitId','unitLabel','time','note','snapshot','calculated','createdAt','updatedAt'];
const validValues=values=>record(values)&&Object.keys(standard).every(key=>Object.hasOwn(values,key))&&
 Object.values(values).every(value=>value===null||known(value));
const validAdditional=rows=>Array.isArray(rows)&&rows.every(row=>record(row)&&text(row.name)&&text(row.unit)&&
 (row.value===null||known(row.value)));
import {equal} from './snapshot-equality.js';
export function validIngredientBase(s){
 if(isBLS(s))return validBLS(s);
 if(s&&Object.hasOwn(s,'blsOrigin')&&!validBLS(s.blsOrigin))return false;
 return record(s)&&only(s,snapshotKeys)&&[s.foodId,s.nutrientId,s.name,s.brand,s.variant].every(text)&&
  (s.productImageId==null||text(s.productImageId))&&record(s.basis)&&only(s.basis,['type','grams'])&&
  ['100g','100ml','portion'].includes(s.basis.type)&&(s.basis.grams===null||positive(s.basis.grams))&&
  (s.portionWeightG===null||positive(s.portionWeightG))&&Array.isArray(s.units)&&
  s.units.every(u=>record(u)&&only(u,['name','grams','ml'])&&text(u.name)&&(u.grams===null||positive(u.grams))&&(u.ml===null||positive(u.ml)))&&
  validValues(s.values)&&validAdditional(s.additional)&&s.additional.every(a=>only(a,['name','unit','value']));
}
function validEntry(entry){
 if(!record(entry)||!['id','mealId','unitId','unitLabel','note','createdAt','updatedAt'].every(key=>text(entry[key]))||
  !(entry.time==null||text(entry.time))||
  !positive(entry.amount))return false;
 const s=entry.snapshot,c=entry.calculated;
 if(isBLS(s)){
  if(!validBLS(s)||!only(entry,entryKeys)||!['g','kg'].includes(entry.unitId))return false;
  const proof=calculate(s,entry.amount,entry.unitId);
  return entry.unitLabel===proof.unitLabel&&equal(proof.calculated,c);
 }
 if(s&&Object.hasOwn(s,'blsOrigin')){
  if(!validIngredientBase(s))return false;
  const proof=calculate(s,entry.amount,entry.unitId);
  return entry.unitLabel===proof.unitLabel&&equal(proof.calculated,c);
 }
 if(s?.kind===estimateKind)return validEstimateEntry(entry);
 if(s?.kind==='dish-v1')return text(s.name)&&Array.isArray(s.ingredients)&&positive(s.total)&&
  record(c)&&validValues(c.values)&&validAdditional(c.additional)&&Array.isArray(c.partial);
 return record(s)&&['foodId','nutrientId','name','brand','variant'].every(key=>text(s[key]))&&
  record(s.basis)&&['100g','100ml','portion'].includes(s.basis.type)&&Array.isArray(s.units)&&
  s.units.every(u=>record(u)&&text(u.name)&&(u.grams===null||positive(u.grams))&&(u.ml===null||positive(u.ml)))&&
  validValues(s.values)&&validAdditional(s.additional)&&record(c)&&validValues(c.values)&&validAdditional(c.additional);
}
export function isDiaryDay(row){
 if(!record(row)||row.kind!=='diary-day-v1'||!calendarDate(row.date)||row.id!==dayId(row.date)||
  !text(row.revision)||!Array.isArray(row.meals)||!Array.isArray(row.entries))return false;
 if(!row.meals.every(m=>record(m)&&text(m.id)&&m.id&&text(m.name)&&m.name.trim()))return false;
 const ids=new Set(row.meals.map(m=>m.id));
 return ids.size===row.meals.length&&row.entries.every(e=>validEntry(e)&&ids.has(e.mealId))&&
  new Set(row.entries.map(e=>e.id)).size===row.entries.length;
}
// Unknown schemas or fields can still encode product dependencies.
export function isIndependentDiaryDay(row){
 return isDiaryDay(row)&&only(row,['id','kind','date','revision','meals','entries'])&&
  plainList(row.meals)&&plainList(row.entries)&&
  row.meals.every(m=>only(m,['id','name']))&&row.entries.every(e=>{
   const s=e.snapshot,c=e.calculated;
   if(isBLS(s))return only(e,entryKeys);
   if(s.kind===estimateKind)return only(e,entryKeys);
   if(s.kind==='dish-v1')return only(e,entryKeys);
   return (s.productImageId==null||text(s.productImageId))&&text(e.time)&&only(e,entryKeys)&&only(s,snapshotKeys)&&only(s.basis,['type','grams'])&&
    (s.basis.grams==null||positive(s.basis.grams))&&(s.portionWeightG==null||positive(s.portionWeightG))&&only(c,['values','additional'])&&
    [s.units,s.additional,c.additional].every(plainList)&&
    s.units.every(u=>only(u,['name','grams','ml']))&&[...s.additional,...c.additional].every(a=>only(a,['name','value','unit']));
  });
}
const requiredDate=date=>{if(!calendarDate(date))throw Error('Bitte ein gültiges Datum wählen.');};
export function getDiaryDay(rows,date){
 requiredDate(date);
 const row=rows.find(item=>item.id===dayId(date));
 if(!row)return emptyDay(date);
 if(!isDiaryDay(row))throw Error('Dieser Tag enthält ein unbekanntes Datenformat. Er bleibt unverändert.');
 return row;
}
export function createSnapshot(food,nutrient){
 verifyTree(food);
 if(!nutrient||nutrient.foodId!==food.id||!['100g','100ml','portion'].includes(nutrient.basis?.type)){
  throw Error('Für dieses Lebensmittel fehlt eine gültige Nährwertbasis.');
 }
 const values=Object.fromEntries([...new Set([...Object.keys(standard),...Object.keys(nutrient.values||{})])].map(key=>
  [key,known(nutrient.values?.[key])?nutrient.values[key]:null]));
 const additional=(Array.isArray(nutrient.additional)?nutrient.additional:[]).filter(row=>text(row?.name)&&text(row.unit))
  .map(({name,value,unit})=>({name,value:known(value)?value:null,unit}));
 const units=(Array.isArray(food.units)?food.units:[]).filter(u=>text(u?.name)&&u.name.trim()&&(positive(u.grams)||positive(u.ml)))
  .map(({name,grams,ml})=>({name,grams:positive(grams)?grams:null,ml:positive(ml)?ml:null}));
 return {...(Object.hasOwn(food,'blsOrigin')?{blsOrigin:structuredClone(food.blsOrigin)}:{}),productImageId:food.productImageId??null,foodId:food.id,nutrientId:nutrient.id,name:food.name,brand:food.brand??'',variant:food.variant??'',
  basis:{type:nutrient.basis.type,grams:positive(nutrient.basis.grams)?nutrient.basis.grams:null},
  portionWeightG:positive(food.portionWeightG)?food.portionWeightG:null,units,values,additional};
}
export function diaryUnits(s,unavailable=[]){
 const {type,grams}=s.basis;
 const isPortion=unit=>unit.name.trim().toLowerCase()==='portion';
 const portions=s.units.filter(isPortion);
 const declared=portions.length===1?portions[0]:null;
 const portionMass=[grams,s.portionWeightG,declared?.grams].find(positive);
 const explicitVolume=declared?.ml;
 const fromMass=type==='100g'?100:type==='portion'?portionMass:null;
 const fromVolume=type==='100ml'?100:type==='portion'?explicitVolume:null;
 const units=[];
 const add=(id,label,factor)=>{if(positive(factor))units.push({id,label,factor});};
 if(fromMass){add('g','g',1/fromMass);add('kg','kg',1000/fromMass);}
 if(fromVolume){add('ml','ml',1/fromVolume);add('l','l',1000/fromVolume);}
 if(type==='portion')add('portion','Portion',1);
 if(type==='100g')add('portion','Portion',s.portionWeightG/100||(declared?declared.grams/100:0));
 if(type==='100ml'&&declared)add('portion','Portion',declared.ml/100);
 s.units.forEach((unit,index)=>{
  const byMass=fromMass&&unit.grams?unit.grams/fromMass:null;
  const byVolume=fromVolume&&unit.ml?unit.ml/fromVolume:null;
  // Prefer the mass conversion already used by b001 when both dimensions are defined.
  const factor=byMass??byVolume;
  const portion=units.find(item=>item.id==='portion');
  if(isPortion(unit)&&portion?.factor===factor)return;
  if(!positive(factor)){unavailable.push(index);return;}
  const label=isPortion(unit)&&portion
   ? unit.name+' ('+(byMass?unit.grams+' g':unit.ml+' ml')+')'
   : unit.name;
  add('defined-'+index,label,factor);
 });
 return units;
}
export function parseQuantity(raw){
 const value=String(raw).trim();
 if(!/^(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(value)||!positive(Number(value.replace(',','.')))){
  throw Error('Bitte eine gültige positive Menge eingeben.');
 }
 return Number(value.replace(',','.'));
}
export function calculate(snapshot,amount,unitId){
 if((isBLS(snapshot)||Object.hasOwn(snapshot,'blsOrigin'))&&!validIngredientBase(snapshot))throw Error('BLS-Quelle ungeprüft');
 const unit=diaryUnits(snapshot).find(candidate=>candidate.id===unitId);
 if(!unit||!positive(amount)||!positive(amount*unit.factor))throw Error('Diese Menge oder Einheit kann nicht umgerechnet werden.');
 const scale=value=>{
  if(value===null)return null;
  const result=value*(amount*unit.factor);
  if(!known(result))throw Error('Menge oder Nährwert ist zu groß.');
  return result;
 };
 return {unitLabel:unit.label,calculated:{values:Object.fromEntries(Object.entries(snapshot.values).map(([k,v])=>[k,scale(v)])),
  additional:snapshot.additional.map(row=>({...row,value:scale(row.value)}))}};
}
export function sumEntries(entries){
 for(const e of entries)if(e.snapshot&&(isBLS(e.snapshot)||Object.hasOwn(e.snapshot,'blsOrigin'))&&!validEntry(e))throw Error('BLS-Buchung ungeprüft');
 const sums=new Map();
 function add(key,label,value){
  if(!sums.has(key))sums.set(key,{label,total:0,count:0,missing:false,seen:new Set()});
  const acc=sums.get(key);
  acc.seen.add(index);
  if(value!==null){acc.total+=value;acc.count++;}else acc.missing=true;
 }
 let index=0;
 for(const entry of entries){
  for(const [key,value] of Object.entries(entry.calculated.values))add(key,standard[key]??key,value);
  for(const {name,unit,value} of entry.calculated.additional){
   const key=JSON.stringify([name.trim().toLowerCase(),unit.trim()]);
   add(key,name+' ('+unit+')',value);
  }
  for(const key of entry.calculated.partial??[])if(sums.has(key))sums.get(key).missing=true;
  index++;
 }
 return new Map([...sums].map(([key,{label,total,count,missing,seen}])=>[key,{label,
  value:count&&Number.isFinite(total)?total:null,partial:count>0&&(seen.size<entries.length||!Number.isFinite(total)||missing)}]));
}

export function readDiaryStore(db,store){
 return new Promise((resolve,reject)=>{
  const request=db.transaction(store).objectStore(store).getAll();
  request.onsuccess=()=>{try{verifyTree(request.result);resolve(request.result)}catch(e){reject(e)}};
  request.onerror=()=>reject(request.error);
 });
}

export function changeDiary(db,expected,mutate,{food,snapshot,mealPhoto}={}){
 return new Promise((resolve,reject)=>{
  const stores=food?['diary','foods','nutrients']:['diary'];
  stores.push('targets','settings','preparations');
  if(mealPhoto)stores.push('images');
  guardedWrite(db,stores,tx=>{
  const store=tx.objectStore('diary');
  const days=new Map();
  let pending=expected.length+(food?2:0)+(mealPhoto?2:0)+1,drafts,error,currentFood,nutrient,allDays,images;
  tx.oncomplete=resolve;
  tx.onabort=()=>reject(error||tx.error||Error('Die Änderung konnte nicht gespeichert werden.'));
  const ready=()=>{
   if(--pending)return;
   try{
    if(food&&(!currentFood||currentFood.archived||currentFood.nutrientId!==snapshot.nutrientId||
     JSON.stringify(createSnapshot(currentFood,nutrient))!==JSON.stringify(snapshot))){
     throw Error('Das Lebensmittel wurde geändert. Bitte erneut auswählen.');
    }
    if(mealPhoto)checkEstimatePhotos({diary:allDays,images});
    const empty=[...days.values()].filter(day=>!day.entries.length);
    const prior=[...days.values()].flatMap(d=>d.meals.map(m=>[d.date,m.id]));
    mutate(days);
    for(const d of days.values())if(d.entries.some(e=>isBLS(e.snapshot)||e.snapshot?.blsOrigin)&&!isDiaryDay({...d,revision:'Prüfung'}))throw Error('Ungültiger BLS-Tag');
    if(mealPhoto){
     const {previous,replacement}=mealPhoto;
     const imageStore=tx.objectStore('images');
     const nextImages=images.filter(image=>image.id!==previous);
     const nextDays=[...allDays.filter(day=>![...days.values()].some(newDay=>newDay.id===day.id)),...days.values()];
     if(replacement)nextImages.push(replacement);
     checkEstimatePhotos({diary:nextDays,images:nextImages});
     if(previous)imageStore.delete(previous);
     if(replacement)imageStore.add(replacement);
    }
    if(prior.some(([date,id])=>!days.get(date).meals.some(m=>m.id===id)&&
     drafts.some(d=>d.kind!==draftKind||d.date===date&&d.mealId===id))){
     throw Error('Mahlzeit durch Entwurf geschützt. Bitte zuerst buchen oder ausdrücklich verwerfen.');
    }
    for(const day of empty){
     if(day.entries.length||day.revision===null)captureDefault(tx,day,localDate());
    }
    for(const day of days.values())store.put({...day,revision:crypto.randomUUID()});
   }catch(e){error=e;tx.abort();}
  };
  if(mealPhoto){
   const diaryRequest=store.getAll(),imageRequest=tx.objectStore('images').getAll();
   diaryRequest.onsuccess=()=>{allDays=diaryRequest.result;ready();};
   imageRequest.onsuccess=()=>{images=imageRequest.result;ready();};
  }
  const prep=tx.objectStore('preparations').getAll();
  prep.onsuccess=()=>{drafts=prep.result;ready();};
  if(food){
   const f=tx.objectStore('foods').get(food.id);
   f.onsuccess=()=>{currentFood=f.result;ready();};
   const n=tx.objectStore('nutrients').get(snapshot.nutrientId);
   n.onsuccess=()=>{nutrient=n.result;ready();};
  }
  for(const expectedDay of expected){
   const request=store.get(expectedDay.id);
   request.onsuccess=()=>{
    try{
     const day=getDiaryDay(request.result?[request.result]:[],expectedDay.date);
     if(day.revision!==expectedDay.revision)throw Error('Dieser Tag wurde inzwischen geändert. Bitte erneut öffnen.');
     days.set(day.date,day);
     ready();
    }catch(e){error=e;tx.abort();}
   };
  }
  },reject);
 });
}
