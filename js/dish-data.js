import {calculate,calendarDate,createSnapshot,diaryUnits,getDiaryDay,parseQuantity,sumEntries,validIngredientBase,localDate,isDiaryDay} from './diary-data.js';
import {byId,fields,kitchenWrite,expectRevision,writeRow,writePhoto,checkKitchen,netWeight,named,positive,requireThat,text,uuid,validPhotos} from './kitchen-data.js';
import {captureDefault} from './target-data.js';
import {equal} from './snapshot-equality.js';

import {checkDraftMeal,dayId,draftKind} from './meal-reference.js';
export {draftKind};
export const dishKind='dish-v1';
export const recipeKind='recipe-v1';
export const versionKind='recipe-version-v1';
const names=['preparations','diary','foods','nutrients','images','categories','recipes','recipeVersions'];
const now=()=>new Date().toISOString();
const validVessel=v=>v===null||fields(v,['id','name','tare'])&&named(v.id)&&named(v.name)&&positive(v.tare);
export const vesselSnapshot=v=>v?{id:v.id,name:v.name,tare:v.tare}:null;
export function newDraft(date,mealId){
 const t=new Date();
 return {kind:draftKind,id:uuid(),date,mealId,revision:null,name:'',ingredients:[],photos:[],photoId:null,
  mode:'weight',weight:'',portions:'',consumed:'',vessel:null,save:'once',recipeId:null,baseId:null,
  time:[t.getHours(),t.getMinutes()].map(n=>String(n).padStart(2,'0')).join(':'),note:'',confirmed:false};
}
export function totals(ingredients,factor=1){
 requireThat(ingredients.length&&positive(factor),'Bitte Zutaten mit gültigen Mengen hinzufügen.');
 const entries=ingredients.map(i=>calculate(i.snapshot,parseQuantity(i.amount),i.unitId));
 const values=[],additional=[],partial=[];
 for(const [key,item] of sumEntries(entries)){
  requireThat(item.value!==null||!item.partial,'Die Nährwertsumme ist zu groß.');
  const value=item.value==null?null:item.value*factor;
  requireThat(value===null||Number.isFinite(value),'Nährwert zu groß.');
  if(item.partial)partial.push(key);
  const extra=ingredients.flatMap(i=>i.snapshot.additional).find(a=>JSON.stringify([a.name.trim().toLowerCase(),a.unit.trim()])===key);
  if(extra)additional.push({...extra,value});
  else values.push([key,value]);
 }
 return {values:Object.fromEntries(values),additional,partial};
}
export function share(row,raw=row.consumed){
 const total=row.mode==='weight'?netWeight(row.weight,row.vessel):parseQuantity(row.portions);
 const amount=parseQuantity(raw);
 requireThat(amount<=total,'Der Verzehr darf die Gesamtmenge nicht überschreiten.');
 return {amount,total,ratio:amount/total,calculated:totals(row.ingredients,amount/total)};
}

const idOrNull=value=>value===null||named(value);
function ingredientOK(i){
 return fields(i,['snapshot','amount','unitId','archivedAccepted'])&&text(i.amount)&&text(i.unitId)&&
  typeof i.archivedAccepted==='boolean'&&validIngredientBase(i.snapshot)&&diaryUnits(i.snapshot).some(u=>u.id===i.unitId);
}
export function validDraft(r){
 return fields(r,['id','kind','revision','date','mealId','name','ingredients','photos','photoId','mode','weight',
  'portions','consumed','vessel','save','recipeId','baseId','time','note','confirmed','updatedAt'])&&
  r.kind===draftKind&&named(r.id)&&named(r.revision)&&calendarDate(r.date)&&named(r.mealId)&&
  Array.isArray(r.ingredients)&&r.ingredients.every(ingredientOK)&&validPhotos(r)&&validVessel(r.vessel)&&
  [r.name,r.weight,r.portions,r.consumed,r.time,r.note,r.updatedAt].every(text)&&typeof r.confirmed==='boolean'&&
  ['weight','portions'].includes(r.mode)&&['once','new','update'].includes(r.save)&&idOrNull(r.recipeId)&&idOrNull(r.baseId);
}
function checkIngredients(data,row,final=false){
 for(const i of row.ingredients){
  const s=i.snapshot,food=byId(data.foods,s.foodId);
  requireThat(food&&byId(data.nutrients,s.nutrientId)?.foodId===food.id,
   'Das Produkt oder die Nährwertversion wird benötigt: '+s.name+' ('+(row.name||'Entwurf')+').');
  const source=createSnapshot(food,byId(data.nutrients,s.nutrientId));
  requireThat(equal(source.values,s.values)&&equal(source.basis,s.basis)&&equal(source.additional,s.additional),
   'Nährwertversion und gespeicherte Berechnungsgrundlage widersprechen sich: '+s.name);
  if(final&&food.archived)requireThat(i.archivedAccepted,'Archivierte Zutat bestätigen oder ersetzen: '+s.name);
  checkProductPhoto(data,s);
 }
}
function checkProductPhoto(data,s){
 if(s.productImageId==null)return;
 const image=byId(data.images,s.productImageId);
 requireThat(image?.type==='PROD'&&image.foodId===s.foodId,'Produktbild wird benötigt: '+s.name+'.');
}
function checkPhotos(data,r){
 for(const id of r.photos)requireThat(byId(data.images,id)?.type==='GER','Gerichtsfoto fehlt oder ist falsch zugeordnet.');
}
export function checkDishes(data){
 validateRecipes(data);
 for(const r of data.preparations)if(r.kind===draftKind)checkDraft(data,r);
 const seen=new Set();
 for(const day of data.diary)if(day.kind==='diary-day-v1')for(const entry of day.entries){
  if(entry.snapshot?.kind===dishKind){
   requireThat(isDiaryDay(day)&&!seen.has(entry.id),'Ungültige oder doppelte Zubereitung.');
   seen.add(entry.id);
   checkBooked(data,entry);
  }else if(entry.snapshot)checkProductPhoto(data,entry.snapshot);
 }
}
function checkDraft(data,r){
  checkDraftMeal(r,byId(data.diary,dayId(r.date)));
  requireThat(validDraft(r)&&!data.diary.some(day=>day.entries?.some(e=>e.id===r.id)),'Ungültiger Gerichtsentwurf.');
  getDiaryDay(data.diary,r.date); // Retain full validation of stored days.
  checkIngredients(data,r);
  const source=byId(data.recipes,r.recipeId);
  requireThat(r.recipeId?source?.kind===recipeKind&&!source.archived&&byId(data.recipeVersions,r.baseId)?.recipeId===r.recipeId:!r.baseId&&r.save!=='update','Rezept wird für einen offenen Entwurf benötigt.');
  checkPhotos(data,r);
}
export function saveDraft(db,draft,photo){
 // Autosave scopes reads to this draft and its references. The lock still
 // covers every referenced store until the draft and any photo commit.
 const bases=draft.ingredients.map(i=>i.snapshot);
 const keys={preparations:[draft.id],diary:['diary-day:'+draft.date],foods:bases.map(s=>s.foodId),
  nutrients:bases.map(s=>s.nutrientId),images:[...draft.photos,...bases.map(s=>s.productImageId)],
  recipes:[draft.recipeId],recipeVersions:[draft.baseId]};
 if(photo){delete keys.images;}
 return kitchenWrite(db,photo?names:Object.keys(keys),(data,tx)=>{
  const prior=expectRevision(data.preparations,draft);
  requireThat(draft.kind===draftKind,'Unbekannter Entwurf.');
  requireThat(!prior||validDraft(prior)&&prior.date===draft.date&&prior.mealId===draft.mealId,'Ungültiger Entwurf.');
  const saved={...draft,revision:uuid(),updatedAt:now()};
  if(photo)writePhoto(data,tx,saved,photo);
  writeRow(data,tx,'preparations',saved);
  if(photo)checkKitchen(data);
  checkDraft(data,saved);
  return saved;
 },keys);
}


const common=['name','ingredients','photos','photoId'];
const versionFields=[...common,'vesselId','categoryId','instructions','notes','net','portions'];
const keys=(row,list)=>Object.fromEntries(list.map(key=>[key,row[key]]));
const complete=r=>named(r.name)&&validPhotos(r)&&Array.isArray(r.ingredients)&&r.ingredients.length&&
 r.ingredients.every(i=>ingredientOK(i)&&positive(parseQuantity(i.amount)));
const template=r=>complete(r)&&[r.categoryId,r.vesselId].every(idOrNull)&&[r.instructions,r.notes].every(text)&&
 [r.net,r.portions].every(n=>n===null||positive(n));
export function validRecipe(r){
 return fields(r,[...versionFields,'id','kind','revision','versionId','favorite','archived','updatedAt','lastUsed'])&&
  r.kind===recipeKind&&template(r)&&[r.id,r.revision,r.versionId,r.updatedAt].every(named)&&
  typeof r.favorite==='boolean'&&typeof r.archived==='boolean'&&text(r.lastUsed);
}
export function validVersion(r){
 return fields(r,[...versionFields,'id','kind','recipeId','number','createdAt'])&&r.kind===versionKind&&
  template(r)&&[r.id,r.recipeId,r.createdAt].every(named)&&Number.isSafeInteger(r.number)&&r.number>0;
}
function validateRecipes(data){
 for(const r of data.recipes.filter(r=>r.kind===recipeKind)){
  const v=byId(data.recipeVersions,r.versionId);
  requireThat(validRecipe(r)&&!data.recipeVersions.some(o=>o.recipeId===r.id&&o.number>v?.number)&&v?.kind===versionKind&&v.recipeId===r.id&&equal(keys(v,versionFields),keys(r,versionFields)),
   'Rezept und Version stimmen nicht überein.');
  requireThat(!r.categoryId||byId(data.categories,r.categoryId)?.kind==='recipe-category','Rezeptkategorie wird von '+r.name+' benötigt.');
  checkIngredients(data,r);
 }
 const numbers=new Set();
 for(const v of data.recipeVersions.filter(v=>v.kind===versionKind)){
  const key=JSON.stringify([v.recipeId,v.number]);
  requireThat(validVersion(v)&&byId(data.recipes,v.recipeId)?.kind===recipeKind&&!numbers.has(key),'Ungültige Rezeptversion.');
  numbers.add(key);checkPhotos(data,v);
  for(const i of v.ingredients)checkProductPhoto(data,i.snapshot);
 }
}
function checkBooked(data,entry){
 const s=entry.snapshot;
 requireThat(fields(s,[...common,'kind','id','recipeId','baseId','vessel','mode','total','gross'])&&complete(s)&&
  named(s.id)&&s.id===entry.id&&[s.recipeId,s.baseId].every(idOrNull)&&!!s.recipeId===!!s.baseId&&validVessel(s.vessel)&&['weight','portions'].includes(s.mode)&&
  positive(s.total)&&entry.amount<=s.total&&
  (s.mode==='weight'?positive(s.gross)&&s.total===s.gross-(s.vessel?.tare??0):s.gross===null&&s.vessel===null)&&
  entry.unitId===s.mode&&entry.unitLabel===(s.mode==='weight'?'g':'Portionen')&&
  equal(totals(s.ingredients,entry.amount/s.total),entry.calculated),'Unstimmige Zubereitung oder Verzehrberechnung.');
 if(byId(data.recipes,s.recipeId))requireThat(byId(data.recipeVersions,s.baseId)?.recipeId===s.recipeId,
  'Die historische Rezeptversion fehlt.');
 checkPhotos(data,s);
 for(const i of s.ingredients)checkProductPhoto(data,i.snapshot);
}
function storeRecipe(data,tx,row){
 const prior=expectRevision(data.recipes,row);
 requireThat(!prior||prior.kind===recipeKind&&!prior.archived,'Rezept nicht aktiv.');
 requireThat(named(row.name),'Bitte einen Rezeptnamen angeben.');
 totals(row.ingredients);
 checkIngredients(data,row,true);
 const latest=prior&&byId(data.recipeVersions,prior.versionId);
 const r={...row,name:row.name.trim(),updatedAt:now(),revision:uuid(),versionId:uuid()};
 const version={...keys(r,versionFields),id:r.versionId,kind:versionKind,recipeId:r.id,createdAt:r.updatedAt,
  number:(latest?.number??0)+1};
 writeRow(data,tx,'recipeVersions',version);
 writeRow(data,tx,'recipes',r);
 return r;
}
export function blankRecipe(){
 return {kind:recipeKind,id:uuid(),revision:null,name:'',favorite:false,archived:false,lastUsed:'',
  ingredients:[],photos:[],photoId:null,net:null,portions:null,vesselId:null,categoryId:null,instructions:'',notes:''};
}
export function fromRecipe(date,mealId,r,categories){
 requireThat(r&&validRecipe(r)&&!r.archived,'Rezept zuerst aus dem Archiv wiederherstellen.');
 const draft={...newDraft(date,mealId),...structuredClone(keys(r,common)),recipeId:r.id,baseId:r.versionId,
  vessel:vesselSnapshot(categories.find(v=>v.id===r.vesselId&&v.kind==='vessel')),
  portions:r.portions==null?'':String(r.portions),mode:r.net||!r.portions?'weight':'portions'};
 for(const i of draft.ingredients)i.archivedAccepted=false;
 if(r.net)draft.weight=String(r.net+(draft.vessel?.tare??0));
 return draft;
}
export function book(db,expected,expectedDay){
 return kitchenWrite(db,[...names,'targets'],(data,tx)=>{
  const row=expectRevision(data.preparations,expected);
  requireThat(row&&validDraft(row)&&equal(row,expected),'Bitte zuerst den aktuellen Entwurf sichern.');
  requireThat(named(row.name)&&/^([01]\d|2[0-3]):[0-5]\d$/.test(row.time),'Bitte Gerichtsname und gültige Verzehrzeit angeben.');
  const day=getDiaryDay(data.diary,row.date);
  requireThat(day.date===expectedDay.date&&day.revision===expectedDay.revision&&day.meals.some(m=>m.id===row.mealId),
   'Der Tag wurde geändert. Entwurf bitte erneut öffnen.');
  requireThat(!day.entries.some(e=>e.id===row.id),'Gericht ist bereits gebucht.');
  checkIngredients(data,row,true);
  const {amount,total,calculated}=share(row);
  const weight=row.mode==='weight',time=now();
  const recipe=byId(data.recipes,row.recipeId);
  requireThat(!row.recipeId||recipe?.kind===recipeKind&&!recipe.archived,'Rezept zunächst wiederherstellen.');
  if(weight&&recipe)requireThat(row.confirmed,'Bitte tatsächliches Endgewicht bestätigen.');
  if(row.save==='update')requireThat(recipe&&recipe.versionId===row.baseId,'Das Rezept wurde geändert. Nur diese Zubereitung oder eine Variante speichern.');
  let recipeId=row.recipeId,baseId=row.baseId;
  if(recipe&&row.save!=='update')writeRow(data,tx,'recipes',{...recipe,lastUsed:time,revision:uuid()});
  if(row.save!=='once'){
   const basis=byId(data.recipeVersions,row.baseId);
   const target=row.save==='update'?recipe:{...blankRecipe(),instructions:basis?.instructions??'',notes:basis?.notes??'',
    categoryId:byId(data.categories,basis?.categoryId)?.kind==='recipe-category'?basis.categoryId:null};
   const saved=storeRecipe(data,tx,{...target,...keys(row,common),lastUsed:time,
    vesselId:weight?row.vessel?.id??null:target.vesselId,net:weight?total:target.net,portions:weight?target.portions:total});
   recipeId=saved.id;baseId=saved.versionId;
  }
  const snapshot={...keys(row,common),kind:dishKind,id:row.id,recipeId,baseId,mode:row.mode,
   vessel:weight?row.vessel:null,gross:weight?parseQuantity(row.weight):null,total};
  const empty=!day.entries.length;
  day.entries.push({id:row.id,mealId:row.mealId,amount,unitId:row.mode,unitLabel:weight?'g':'Portionen',
   snapshot,time:row.time,note:row.note,calculated,createdAt:time,updatedAt:time});
  day.revision=uuid();
  if(empty)captureDefault(tx,day,localDate());
  writeRow(data,tx,'diary',day);
  tx.objectStore('preparations').delete(row.id);
  data.preparations=data.preparations.filter(d=>d.id!==row.id);
  checkDishes(data);
  return day;
 });
}
export function corrected(entry,amount){
 const s=entry.snapshot;
 requireThat(positive(amount)&&amount<=s.total,'Verzehr muss positiv sein und darf die Gesamtmenge nicht überschreiten.');
 return {...entry,amount,calculated:totals(s.ingredients,amount/s.total),updatedAt:now()};
}

export function saveRecipe(db,recipe,photo){
 return kitchenWrite(db,names,(data,tx)=>{
  const row=structuredClone(recipe);
  if(photo)writePhoto(data,tx,row,photo);
  const saved=storeRecipe(data,tx,row);
  checkKitchen(data);checkDishes(data);
  return saved;
 });
}
export function flagRecipe(db,row,key,value){
 return kitchenWrite(db,names,(data,tx)=>{
  const current=expectRevision(data.recipes,row);
  requireThat(current&&validRecipe(current)&&['favorite','archived'].includes(key),'Rezept nicht gefunden.');
  if(key==='archived'&&value)requireThat(!data.preparations.some(p=>p.recipeId===row.id),
   'Bitte zugehörige Entwürfe zuerst buchen oder verwerfen.');
  writeRow(data,tx,'recipes',{...current,revision:uuid(),[key]:value});
  checkDishes(data);
 });
}
