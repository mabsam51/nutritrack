import {equal} from './snapshot-equality.js';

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
 check(keys(record,[...header,'basis','name','items'],['notes'])&&
  (importing?record.type==='estimated_meal'&&record.schemaVersion===1:record.kind===estimateKind)&&
  record.basis==='full_served_portion','Erwartet wird eine Mahlzeitenschätzung im JSON-Format 1 für die vollständig servierte Portion.');
 check(named(record.name)&&(!Object.hasOwn(record,'notes')||note(record.notes)),'Bitte Mahlzeitennamen und Hinweise prüfen.');
 check(Array.isArray(record.items)&&record.items.length>0,'Die Mahlzeit muss mindestens einen Bestandteil enthalten.');
 const ids=new Set();
 for(const [index,item] of record.items.entries()){
  const label='Bestandteil '+(index+1);
  check(keys(item,['id','name','estimatedWeightG','nutrients','confidence',...(importing?[]:['share'])],['notes'])&&
   named(item.id)&&named(item.name)&&!ids.has(item.id)&&(!Object.hasOwn(item,'notes')||note(item.notes)),label+': Name, eindeutige ID oder Hinweise ungültig.');
  ids.add(item.id);
  check(confidence.has(item.confidence),label+': Ungültige Schätzsicherheit.');
  check(item.estimatedWeightG===null||(numeric(item.estimatedWeightG)&&item.estimatedWeightG>0),label+': Das geschätzte Gewicht muss positiv oder unbekannt sein.');
  check(keys(item.nutrients,values)&&Object.values(item.nutrients).every(n=>n===null||numeric(n)),label+': Genau sechs nichtnegative Nährwerte oder null erwartet.');
  if(!importing){
   const {share,estimatedWeightG}=item;
   check(keys(share,['unit','value'])&&numeric(share.value)&&
    (share.unit==='percent'?share.value<=100:share.unit==='g'&&estimatedWeightG!==null&&share.value<=estimatedWeightG),
    label+': Der Verzehr muss zwischen null und der servierten Menge liegen.');
  }
 }
}
export function parseEstimate(text){
 let value;
 try{value=JSON.parse(text);}catch{throw Error('Ungültiges JSON. Bitte die JSON-Antwort ohne Markdown einfügen.');}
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
   check(version===5&&validEstimateEntry(entry),'Ungültige oder inkompatible Mahlzeitenschätzung in der Datensicherung.');
 }
}
