import {isBLS,validBLS} from './bls.js';
import {isHistory,validHistory,checkHistory,detachProducts,usages} from './product-history.js';
import {validRecipe,validVersion,validDraft,checkDishes} from './dish-data.js';
import {checkEstimatePhotos,estimateKind,mealPhotoType} from './estimated-meal-data.js';
import {checkKitchen,photoTypes,validCategory} from './kitchen-data.js';
import {stores} from './database.js';
import {calendarDate,isIndependentDiaryDay} from './diary-data.js';
import {optimizationKey,defaults} from './image-optimization.js';
import {settingId,matrixVersion,presets,resolveSetting,validSnapshot,nutrients as toleranceNutrients,fields as toleranceFields} from './tolerance.js';

const dayTypes=new Map([['nz-day-v1','nz-day:'],['nz-nutrition-v1','nz-nutrition:'],['nz-pending-v1','nz-nutrition:']]);
const isProfile=row=>row.kind==='nz-profile-v1'&&row.id.startsWith('nz-profile:')&&typeof row.name==='string'&&Array.isArray(row.goals);
const currentImages=foods=>new Set(foods.flatMap(row=>[row.productImageId,row.nutritionImageId]).filter(Boolean));
const uncheckedStores={

 mealTemplates:'Mahlzeitenvorlagen',importQueue:'Importwarteschlange'
};
const own=(record,keys)=>Object.keys(record).every(key=>keys.includes(key));
const positiveVersion=value=>Number.isSafeInteger(value)&&value>=1;

export const options={
 density:'Darstellungsdichte',theme:'Erscheinungsbild',enabled:'Bildoptimierung aktivieren',
 'PROD.maxEdge':'Produktbilder: Auflösung','PROD.quality':'Produktbilder: Qualität',
 'NW.maxEdge':'Nährwertbilder: Auflösung','NW.quality':'Nährwertbilder: Qualität',
 optimization:'Alle Bildoptimierungseinstellungen',goal:'Ernährungsziel',matrix:'Individuelle Toleranzmatrix',
 goalAndMatrix:'Ernährungsziel und individuelle Toleranzmatrix',
 prompt:'Individueller KI-Massenerfassungsprompt',all:'Alle Benutzereinstellungen'
};

const plain=value=>value!==null&&typeof value==='object'&&Object.getPrototypeOf(value)===Object.prototype;
const text=value=>typeof value==='string';
const token=value=>text(value)||value===null;
const number=value=>Number.isFinite(value)||value===null;
const bool=value=>typeof value==='boolean';
const shape=schema=>value=>plain(value)&&Object.entries(value).every(([key,field])=>
 Object.hasOwn(schema,key)&&schema[key](field));
const list=valid=>value=>Array.isArray(value)&&Object.keys(value).length===value.length&&
 Object.keys(value).every((key,index)=>key===String(index)&&valid(value[index]));
const scalarMap=value=>plain(value)&&Object.values(value).every(number);
const basis=shape({type:text,grams:number});
const extra=list(shape({name:text,value:number,unit:text}));
const goal=list(shape({key:text,name:text,unit:text,type:text,value:number}));
const matrixRow=shape(Object.fromEntries(toleranceFields.map(key=>[key,number])));
const matrix=shape(Object.fromEntries(toleranceNutrients.map(key=>[key,matrixRow])));
const optimizationProfile=shape({maxEdge:number,quality:number});
const optimization=shape({enabled:bool,PROD:optimizationProfile,NW:optimizationProfile});
const tolerance=shape({mode:text,matrixVersion:number,customMatrix:matrix,revision:token});
const knownFood=shape({blsOrigin:validBLS,
 id:text,code:text,name:text,brand:token,variant:token,category:token,pack:token,notes:token,
 favorite:bool,archived:bool,portionWeightG:number,basis,additional:extra,
 units:list(shape({name:text,grams:number,ml:number,gramsSource:token,mlSource:token})),
 nutrientId:token,productImageId:token,nutritionImageId:token,createdAt:token,updatedAt:token
});
const knownNutrient=shape({
 id:text,foodId:text,version:number,basis,values:scalarMap,additional:extra,source:token,createdAt:token,
 extraction:shape({source:text,basis,imported:scalarMap,product_state:token})
});
const knownImage=shape({
 ownerId:text,ownerName:text,id:text,foodId:text,type:text,version:number,createdAt:token,previousImageId:token,
 blob:value=>value instanceof Blob,originalName:text,mime:text,size:number,filename:text,originalSha256:text,
 optimization:shape({format:text,maxEdge:number,quality:number,originalWidth:number,originalHeight:number,originalSize:number})
});
const knownProfile=shape({id:text,kind:text,name:text,goals:goal,revision:token,isDefault:bool,archived:bool});
const knownDay=shape({id:text,kind:text,date:text,goals:goal,revision:token,assignedAt:token,profileId:token,name:token});
const knownNutritionDay=shape({
 id:text,kind:text,date:text,assignedAt:token,revision:token,mode:token,matrixVersion:number,
 matrix:value=>value===null||matrix(value)
});
const knownPendingDay=shape({id:text,kind:text,date:text});

function knownTarget(row){
 if(isProfile(row))return knownProfile(row);
 const prefix=dayTypes.get(row.kind);
 if(!prefix||!calendarDate(row.date)||row.id!==prefix+row.date)return false;
 if(row.kind==='nz-day-v1')return Array.isArray(row.goals)&&knownDay(row);
 if(row.kind==='nz-pending-v1')return knownPendingDay(row);
 return knownNutritionDay(row)&&(validSnapshot(row,row.date)||
  row.mode===null&&row.matrix===null&&row.matrixVersion===null);
}

function knownSetting(row){
 if(!shape({id:text,value:()=>true})(row)||!Object.hasOwn(row,'value'))return false;
 const {id,value}=row;
 if(isHistory(row))return validHistory(row);
 if(id==='density')return ['compact','standard'].includes(value);
 if(id==='theme'||id==='lastBackupExport'||id==='aiBatchPrompt')return token(value);
 if(id===optimizationKey)return optimization(value);
 if(id===settingId)return tolerance(value);
 return (id==='foodCounter'||/^imageVersion:.+:(PROD|NW)$/.test(id)||/^nutrientVersion:.+$/.test(id))&&
  Number.isSafeInteger(value)&&value>=0;
}

// Only recognized independent records may remain alongside a selective deletion.
// The internal backup store is an independent, protected archive, never a live reference source.
const classifiedStores={
 recipes:['Rezepte',validRecipe],recipeVersions:['Rezeptversionen',validVersion],preparations:['Zubereitungen',validDraft],categories:['Kategorien',validCategory],foods:['Lebensmittel',knownFood],nutrients:['Nährwertversionen',knownNutrient],
 images:['Bilder',row=>knownImage(row)&&(photoTypes.includes(row.type)||!('ownerId' in row||'ownerName' in row))],diary:['Tagebuch',isIndependentDiaryDay],
 targets:['Ziele und Tageszielwerte',knownTarget],settings:['Einstellungen',knownSetting]
};

export function assertDeletionDependencies(data){
 checkHistory(data);checkKitchen(data);checkDishes(data);checkEstimatePhotos(data);
 const blocked=[];
 for(const [name,label] of Object.entries(uncheckedStores)){
  if(!Array.isArray(data[name])||data[name].length)blocked.push(label+' ('+name+')');
 }
 for(const [name,[label,known]] of Object.entries(classifiedStores)){
  try{
   if(Array.isArray(data[name])&&data[name].every(known))continue;
  }catch{ /* Unreadable records are not a basis for a deletion. */ }
  blocked.push(label+' ('+name+')');
 }
 if(blocked.length)throw Error('Löschung gesperrt: Ungeklärte Abhängigkeiten oder Datenformate in '+blocked.join(', ')+'.');
}

function selected(rows,ids,all){
 if(all)return rows;
 const found=rows.filter(row=>ids.includes(row.id));
 if(!found.length||found.length!==ids.length)throw Error('Keine gültige Auswahl.');
 return found;
}

function remove(rows,toRemove){
 const ids=new Set(toRemove.map(row=>row.id));
 return rows.filter(row=>!ids.has(row.id));
}

function upsert(rows,value){
 return [...rows.filter(row=>row.id!==value.id),value];
}

function preserveCounter(after,id,versions){
 const prior=after.settings.find(row=>row.id===id);
 if(versions.some(value=>!positiveVersion(value))||
  prior&&(!Number.isSafeInteger(prior.value)||prior.value<0))throw Error('Versionszähler oder Versionsverlauf nicht eindeutig.');
 const value=versions.reduce((max,version)=>Math.max(max,version),prior?.value??0);
 if(value>0&&value!==prior?.value)after.settings=upsert(after.settings,{...prior,id,value});
}

function protectPhotos(data,ids){
 for(const day of data.diary)for(const entry of day.entries){
  if(ids.has(entry.snapshot.productImageId))throw Error('Löschung gesperrt: Das Tagebuch vom '+day.date+' benötigt das Produktbild.');
 }
}
function foodChanges(before,after,selection){
 const foods=selected(before.foods,selection.ids,selection.all);
 const ids=new Set(foods.map(row=>row.id));
 const rest=before.foods.filter(row=>!ids.has(row.id));
 const activeImages=currentImages(rest),activeNutrients=new Set(rest.map(row=>row.nutrientId));
 const images=before.images.filter(row=>ids.has(row.foodId));
 const nutrients=before.nutrients.filter(row=>ids.has(row.foodId));
 const imageIds=new Set(images.map(row=>row.id));
 const historical=checkHistory(before);
 if(foods.some(food=>[[food.productImageId,images,'PROD'],[food.nutritionImageId,images,'NW'],[food.nutrientId,nutrients]].some(([id,rows,type])=>
  id!=null&&!rows.some(row=>row.id===id&&row.foodId===food.id&&(!type||row.type===type))))||
  images.some(row=>activeImages.has(row.id))||nutrients.some(row=>activeNutrients.has(row.id))||
  before.images.some(row=>!imageIds.has(row.id)&&imageIds.has(row.previousImageId))||
  selection.all&&(images.length!==before.images.filter(i=>!photoTypes.includes(i.type)&&!historical.has(i.id)).length||nutrients.length!==before.nutrients.length))
  throw Error('Gemeinsam genutzte, verwaiste oder widersprüchliche Zuordnungen sperren den Vorgang.');
 for(const food of foods){
  for(const type of ['PROD','NW'])preserveCounter(after,'imageVersion:'+food.id+':'+type,
   images.filter(row=>row.foodId===food.id&&row.type===type).map(row=>row.version));
  preserveCounter(after,'nutrientVersion:'+food.id,nutrients.filter(row=>row.foodId===food.id).map(row=>row.version));
 }
 after.foods=rest;
 detachProducts(before,after,foods);
 after.nutrients=remove(before.nutrients,nutrients);
 return selection.all||foods.length>1&&foods.length===before.foods.length?4:foods.length>1?3:2;
}

export function eligibleHistory(before,type){
 const name=type==='nutrients'?'nutrients':'images';
 const current=name==='images'?currentImages(before.foods):new Set(before.foods.map(row=>row.nutrientId));
 const historical=name==='images'?checkHistory(before):new Set();
 return before[name].filter(row=>(name==='nutrients'||row.type===type)&&!current.has(row.id)&&!historical.has(row.id));
}

function historicalChanges(before,after,selection){
 const type=selection.type, name=type==='nutrients'?'nutrients':'images';
 const current=name==='images'?currentImages(before.foods):new Set(before.foods.map(row=>row.nutrientId));
 const eligible=eligibleHistory(before,type);
 const rows=selected(eligible,selection.ids,selection.all);
 const ids=new Set(rows.map(row=>row.id));
 if(name==='nutrients')for(const {item} of usages(before)){
  const s=item.snapshot;
  if(s.blsOrigin&&ids.has(s.nutrientId))throw Error('Diese BLS-Nährwertversion wird noch benötigt: '+s.name);
 }
 if(name==='images'){
  protectPhotos(before,ids);
  const pictures=new Map(before.images.map(i=>[i.id,i]));
  for(const {item} of usages(before)){
   const seen=new Set();
   let id=item.snapshot.productImageId;
   while(id!=null&&!seen.has(id)){
    if(ids.has(id))throw Error('Das Bild gehört zur benötigten Bildhistorie von '+item.snapshot.name+'.');
    seen.add(id);id=pictures.get(id)?.previousImageId;
   }
  }
 }
 const owners=new Set(rows.map(row=>row.foodId));
 if([...owners].some(id=>!before.foods.some(row=>row.id===id)))throw Error('Eine historische Version hat keine eindeutig zugeordnete Produktidentität.');
 const other=before[name].filter(row=>!ids.has(row.id));
 if(name==='images'){
  const byId=new Map(before.images.map(row=>[row.id,row]));
  for(const image of before.images.filter(row=>owners.has(row.foodId)&&row.type===type)){
   if(image.previousImageId==null)continue;
   const previous=byId.get(image.previousImageId);
   if(!previous||previous.foodId!==image.foodId||previous.type!==type||
    !positiveVersion(previous.version)||!positiveVersion(image.version)||previous.version>=image.version)
    throw Error('Die betroffene Bildhistorie enthält einen unbekannten oder zyklischen Vorgängerbezug.');
  }
 }
 if(name==='images'&&other.some(row=>ids.has(row.previousImageId)&&
  (current.has(row.id)||!rows.some(old=>old.id===row.previousImageId&&old.foodId===row.foodId&&old.type===row.type))))
  throw Error('Geschützter oder unbekannter Verweis auf eine historische Version.');
 for(const owner of owners){
  const versions=before[name].filter(row=>row.foodId===owner&&(name==='nutrients'||row.type===type)).map(row=>row.version);
  preserveCounter(after,(name==='images'?'imageVersion:'+owner+':'+type:'nutrientVersion:'+owner),versions);
 }
 after[name]=name==='images'?other.map(row=>ids.has(row.previousImageId)?{...row,previousImageId:null}:row):other;
 const wholeHistory=eligible.some(row=>rows.some(item=>item.foodId===row.foodId)&&
  eligible.filter(item=>item.foodId===row.foodId).every(item=>ids.has(item.id)));
 return selection.all||rows.length>1&&rows.length===eligible.length?4:wholeHistory||rows.length>1?3:2;
}

function profileChanges(before,after,selection){
 const profiles=before.targets.filter(isProfile);
 const chosen=selected(profiles,selection.ids,selection.all);
 const affected=chosen.filter(row=>row.isDefault);
 after.targets=remove(before.targets,chosen);
 if(affected.length){
  if(affected.length!==1||profiles.filter(row=>row.isDefault).length!==1)
   throw Error('Die Standardprofilzuordnung ist widersprüchlich.');
  const id=selection.replacement;
  if(!id)throw Error('Bitte gültiges Ersatzprofil oder „Ohne Standardprofil“ ausdrücklich auswählen.');
  if(id!=='none'){
   const replacement=after.targets.find(row=>isProfile(row)&&row.id===id&&!row.archived);
   if(!replacement)throw Error('Ersatzprofil ungültig.');
   after.targets=upsert(after.targets,{...replacement,isDefault:true,revision:crypto.randomUUID()});
  }
 }
 return selection.all||chosen.length>1&&chosen.length===profiles.length?4:chosen.length>1?3:2;
}

function resetSettings(before,after,{option,replacement}){
 const row=id=>before.settings.find(item=>item.id===id);
 const del=id=>{
  const existing=row(id);
  const knownOption=existing==null||own(existing,['id','value'])&&(
   id!==optimizationKey||existing.value&&own(existing.value,['enabled','PROD','NW'])&&
   ['PROD','NW'].every(type=>existing.value[type]==null||own(existing.value[type],['maxEdge','quality']))
  )&&(id!==settingId||tolerance(existing.value));
  if(!knownOption)throw Error('Einstellung enthält unbekannte Zusatzdaten. Rücksetzung gesperrt: '+id+'.');
  after.settings=after.settings.filter(item=>item.id!==id);
 };
 const put=(id,value)=>{after.settings=upsert(after.settings,{...row(id),id,value});};
 if(option==='all'){
  for(const id of ['theme','density',optimizationKey,settingId,'aiBatchPrompt'])del(id);
  return 4;
 }
 if(option==='theme'||option==='density'){del(option);return 1;}
 if(option==='prompt'){del('aiBatchPrompt');return 2;}
 if(option==='optimization'){del(optimizationKey);return 3;}
 if(option==='goalAndMatrix'){del(settingId);return 3;}
 if(option==='goal'||option==='matrix'){
  const previous=row(settingId);
  if(!previous)return option==='goal'?1:2;
  if(!resolveSetting(previous))throw Error('Ernährungsziel kann nicht sicher ausgewertet werden.');
  const value={...previous.value,revision:crypto.randomUUID(),matrixVersion};
  if(option==='goal')value.mode='recomposition';
  if(option==='matrix'){
   if(!Object.hasOwn(value,'customMatrix'))return 2;
   if(value.mode==='custom'){
    if(!Object.hasOwn(presets,replacement))throw Error('Bitte ein gültiges Standardziel ausdrücklich auswählen.');
    value.mode=replacement;
   }
   if(!matrix(value.customMatrix))throw Error('Individuelle Toleranzmatrix enthält unbekannte Zusatzdaten. Rücksetzung gesperrt.');
   delete value.customMatrix;
  }
  put(settingId,value);
  return option==='goal'?1:2;
 }
 const current=row(optimizationKey)?.value;
 if(option==='enabled')put(optimizationKey,{...current,enabled:defaults.enabled});
 else{
  const [type,key]=option.split('.');
  if(!Object.hasOwn(defaults,type)||!['maxEdge','quality'].includes(key))throw Error('Einstellung nicht rücksetzbar.');
  put(optimizationKey,{...current,[type]:{...current?.[type],[key]:defaults[type][key]}});
 }
 return 1;
}

export function planReset(before,selection){
 if(['foods','history','profiles','diary','kitchen'].includes(selection.area))assertDeletionDependencies(before);
 const after={...before};
 let level,word,reset=false;
 switch(selection.area){
  case 'kitchen':{
   if(!selection.id||[...before.preparations,...before.categories,...before.recipes].filter(r=>r.id===selection.id).length!==1)
    throw Error('Bitte einen eindeutigen Eintrag wählen.');
   if(before.recipes.some(r=>r.id===selection.id)){
    if(before.preparations.some(r=>r.recipeId===selection.id))throw Error('Offene Zubereitung benötigt dieses Rezept.');
    after.recipes=before.recipes.filter(r=>r.id!==selection.id);
    after.recipeVersions=before.recipeVersions.filter(v=>v.recipeId!==selection.id);
    level=3;
    break;
   }
   if(before.preparations.some(r=>r.id===selection.id)){
    const row=before.preparations.find(r=>r.id===selection.id);
    after.preparations=remove(before.preparations,[row]);
    level=row.photos.length?3:2;
    break;
   }
   const [item]=selected(before.categories,[selection.id],false);
   after.categories=remove(before.categories,[item]);
   after.images=before.images.filter(i=>i.type!=='GEF'||i.ownerId!==item.id);
   level=after.images.length===before.images.length?2:3;
   break;
  }
  case 'diary':{
   const {all,start,end}=selection;
   if(!all&&(!calendarDate(start)||!calendarDate(end)||start>end))throw Error('Bitte einen gültigen inklusiven Zeitraum wählen.');
   const matches=row=>all||row.date>=start&&row.date<=end;
   if(before.preparations.some(matches))throw Error('Offene Gerichtsentwürfe zuerst buchen oder bewusst verwerfen.');
   after.diary=before.diary.filter(row=>!matches(row));
   after.targets=before.targets.filter(row=>!dayTypes.has(row.kind)||!matches(row));
   level=all?4:start===end?2:3;
   break;
  }
  case 'foods':level=foodChanges(before,after,selection);break;
  case 'history':level=historicalChanges(before,after,selection);break;
  case 'profiles':level=profileChanges(before,after,selection);break;
  case 'settings':
   level=resetSettings(before,after,selection);
   if(level===4)word='ZURÜCKSETZEN';
   break;
  case 'factory':
   for(const name of stores)after[name]=[];
   after.settings=[{id:'foodCounter',value:0}];
   level=5;
   word='WERKSRESET';
   reset=true;
   break;
  default:throw Error('Unbekannter Rücksetzbereich.');
 }
 // Remove a photo family only when the approved selection removes its last
 // reference. Keep all predecessors while any consumer still needs the chain.
 if(['kitchen','diary'].includes(selection.area)){
  const referenced=d=>new Set([...d.recipeVersions,...d.preparations,
   ...d.diary.flatMap(day=>day.entries.map(entry=>entry.snapshot))].flatMap(row=>row.photos??[]));
  const old=referenced(before),used=referenced(after);
  const owners=ids=>new Set(before.images.filter(i=>i.type==='GER'&&ids.has(i.id)).map(i=>i.ownerId));
  const lost=owners(old),kept=owners(used);
  after.images=after.images.filter(i=>i.type!=='GER'||!lost.has(i.ownerId)||kept.has(i.ownerId));
  if(after.images.length!==before.images.length)level=Math.max(3,level);
 }
 if(!reset&&selection.area!=='settings'){
  if(selection.area==='diary'){
   const kept=new Set(after.diary.flatMap(day=>day.entries.filter(entry=>entry.snapshot?.kind===estimateKind)
    .map(entry=>entry.snapshot.photoId)));
   after.images=after.images.filter(image=>image.type!==mealPhotoType||kept.has(image.id));
   if(after.images.length!==before.images.length)level=Math.max(3,level);
  }
  checkDishes(after);checkKitchen(after);checkEstimatePhotos(after);
 }
 const changes=stores.map(name=>{
  const previous=new Map(before[name].map(row=>[row.id,row]));
  const next=new Map(after[name].map(row=>[row.id,row]));
  return {name,removed:before[name].filter(row=>reset||!next.has(row.id)),
   created:after[name].filter(row=>reset||!previous.has(row.id)),
   modified:after[name].filter(row=>!reset&&previous.has(row.id)&&previous.get(row.id)!==row)};
 }).filter(item=>reset||item.removed.length||item.created.length||item.modified.length);
 if(!changes.length)throw Error('Im gewählten Umfang gibt es nichts zu ändern.');
 return {level,word:word??(level===4?'LÖSCHEN':null),reset,after,changes};
}

// Exchange uses the same closed field sets as the dependency checks.
export {knownFood,knownNutrient,knownImage};
