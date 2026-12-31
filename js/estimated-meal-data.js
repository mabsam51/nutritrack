import {equal} from './snapshot-equality.js';

export const mealPhotoType='MAHL';
export const estimateKind='estimated-meal-v1';
export const estimateFields=[
 ['energyKcal','energy_kcal','Energie (kcal)'],['proteinG','protein_g','Eiweiß (g)'],
 ['fatG','fat_g','Fett (g)'],['carbohydratesG','carbohydrates_g','Kohlenhydrate (g)'],
 ['fiberG','fiber_g','Ballaststoffe (g)'],['saltG','salt_g','Salz (g)']
];
const confidence=new Set(['low','medium','high']);
const numeric=value=>typeof value==='number'&&Number.isFinite(value)&&value>=0&&value<=Number.MAX_SAFE_INTEGER;
const object=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
const keys=(value,allowed,optional=[])=>object(value)&&allowed.every(key=>Object.hasOwn(value,key))&&
 Object.keys(value).every(key=>allowed.includes(key)||optional.includes(key));
const named=value=>typeof value==='string'&&value.trim().length>0;
const note=value=>typeof value==='string';
const values=estimateFields.map(([key])=>key);
const check=(condition,message)=>{if(!condition)throw Error(message);};

function validate(record,importing){
 const header=importing?['type','schemaVersion']:['kind'];
 check(keys(record,[...header,'basis','name','items'],['notes',...(importing?[]:['photoId'])])&&
  (importing?record.type==='estimated_meal'&&record.schemaVersion===1:record.kind===estimateKind)&&
  record.basis==='full_served_portion','Erwartet wird eine Mahlzeitenschätzung im JSON-Format 1 für die vollständig servierte Portion.');
 check(importing||!Object.hasOwn(record,'photoId')||named(record.photoId),'Ungültige Referenz auf das Mahlzeitenfoto.');
 check(named(record.name)&&(!Object.hasOwn(record,'notes')||note(record.notes)),'Bitte Mahlzeitennamen und Hinweise prüfen.');
 check(Array.isArray(record.items)&&record.items.length>0,'Die Mahlzeit muss mindestens einen Bestandteil enthalten.');
 const ids=new Set();
 for(const [index,item] of record.items.entries()){
  const label='Bestandteil '+(index+1);
  check(keys(item,['id','name','estimatedWeightG','nutrients','confidence',...(importing?[]:['share'])],['notes'])&&
   named(item.id)&&named(item.name)&&!ids.has(item.id)&&(!Object.hasOwn(item,'notes')||note(item.notes)),label+': Bitte Name, eindeutige ID und Hinweise des Bestandteils prüfen.');
  ids.add(item.id);
  check(confidence.has(item.confidence),label+': Ungültige Schätzsicherheit.');
  check(item.estimatedWeightG===null||(numeric(item.estimatedWeightG)&&item.estimatedWeightG>0),label+': Das geschätzte Gewicht muss positiv oder unbekannt sein.');
  check(keys(item.nutrients,values)&&Object.values(item.nutrients).every(n=>n===null||numeric(n)),label+': Nährwerte ungültig. Bitte für alle sechs Felder eine nichtnegative Zahl oder null eintragen.');
  if(!importing){
   const {share,estimatedWeightG}=item;
   check(keys(share,['unit','value'])&&numeric(share.value)&&
    (share.unit==='percent'?share.value<=100:share.unit==='g'&&estimatedWeightG!==null&&share.value<=estimatedWeightG),
    label+': Der Verzehr muss zwischen null und der servierten Menge liegen.');
  }
 }
}
// Repair only escaped JSON delimiters and the two exact schema tokens.
function repairTransport(text){
 let output='',depth=0,topKey='';
 const tokens=/"(?:\\[\s\S]|[^"\\])*"|\\?[{}\[\]:,]|[^"{}\[\]:,\\]+|[\s\S]/g;
 for(const match of text.matchAll(tokens)){
  let token=match[0];
  if(token[0]==='\\'&&token.length===2)token=token[1];
  if(token==='{'||token==='[')depth++;
  if(token==='}'||token===']')depth--;
  if(depth===1&&token.startsWith('"')){
   if(/^\s*\\?:/.test(text.slice(match.index+match[0].length))){
    topKey=token;
   }else if(topKey==='"type"'&&/^"estimated\\?_meal"$/.test(token)){
    token='"estimated_meal"';
   }else if(topKey==='"basis"'&&/^"full\\?_served\\?_portion"$/.test(token)){
    token='"full_served_portion"';
   }
  }
  output+=token;
 }
 return output;
}
function readEstimateJson(text){
 const input=String(text).trim();
 const fenced=/^```(?:json)?[ \t]*\r?\n([\s\S]*?)\r?\n```[ \t]*$/i.exec(input);
 const body=(fenced?fenced[1]:input).trim();
 try{return JSON.parse(body);}catch{}
 try{return JSON.parse(repairTransport(body));}catch{}
 // A single, completely escaped JSON text can be recognized by round trip.
 // Never unescape a mixture of raw quotes and escaped structural quotes.
 if(/^\{\s*\\"/.test(body)){
  try{
   const decoded=JSON.parse('"'+body+'"');
   if(JSON.stringify(decoded).slice(1,-1)===body)return JSON.parse(decoded);
  }catch{}
 }
 throw Error('Ungültige JSON-Syntax. Bitte genau ein vollständiges JSON-Objekt kopieren, ohne Begleittext.');
}
export function parseEstimate(text){
 const value=readEstimateJson(text);
 validate(value,true);
 return {kind:estimateKind,basis:value.basis,name:value.name,notes:value.notes??'',
  items:value.items.map(item=>({...item,notes:item.notes??'',share:{unit:'percent',value:100}}))};
}
export function fraction(item){
 return item.share.value/(item.share.unit==='g'?item.estimatedWeightG:100);
}
export function calculateEstimate(snapshot){
 validate(snapshot,false);
 const values={},partial=[];
 const consumed=snapshot.items.filter(item=>item.share.value>0);
 for(const [input,key] of estimateFields){
  const known=consumed.filter(item=>item.nutrients[input]!==null);
  const total=known.reduce((sum,item)=>sum+item.nutrients[input]*fraction(item),0);
  check(numeric(total),'Die berechnete Menge ist zu groß.');
  values[key]=known.length||!consumed.length?total:null;
  if(known.length&&known.length<consumed.length)partial.push(key);
 }
 return {values,partial,additional:[]};
}
export function validEstimateEntry(entry){
 try{
  return entry.amount===1&&entry.unitId==='meal'&&entry.unitLabel==='Mahlzeit'&&
   equal(calculateEstimate(entry.snapshot),entry.calculated);
 }catch{return false;}
}
export function checkEstimateArchive(days,version){
 for(const day of days){
  if(!Array.isArray(day.entries))continue;
  for(const entry of day.entries)if(entry?.snapshot?.kind===estimateKind)
   check(([6,7,8].includes(version)||version===5&&!Object.hasOwn(entry.snapshot,'photoId'))&&validEstimateEntry(entry),'Ungültige oder inkompatible Mahlzeitenschätzung in der Datensicherung.');
 }
}

export function checkEstimatePhotos(data,version=8){
 const images=new Map(data.images.filter(image=>image.type===mealPhotoType).map(image=>[image.id,image]));
 const used=new Set(),owners=new Set();
 for(const day of data.diary){
  if(!Array.isArray(day.entries))continue;
  for(const entry of day.entries){
   const snapshot=entry?.snapshot;
   if(snapshot?.kind!==estimateKind||!Object.hasOwn(snapshot,'photoId'))continue;
   const photo=images.get(snapshot.photoId);
   check([6,7,8].includes(version)&&named(entry.id)&&!used.has(snapshot.photoId)&&!owners.has(entry.id)&&photo&&
    photo.ownerId===entry.id&&photo.foodId==null&&photo.previousImageId==null&&photo.version===1&&
    named(photo.ownerName)&&named(photo.filename)&&photo.blob instanceof Blob&&photo.blob.size>0&&
    photo.size===photo.blob.size&&photo.mime===photo.blob.type&&photo.mime.startsWith('image/'),
    'Mahlzeitenfoto fehlt, ist widersprüchlich oder gehört zu einem anderen Eintrag.');
   used.add(snapshot.photoId);owners.add(entry.id);
  }
 }
 check(used.size===images.size,'Mahlzeitenfoto ohne zugehörigen Tagebucheintrag.');
}
