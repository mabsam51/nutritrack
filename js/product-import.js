import {equal} from './snapshot-equality.js';
import {digest,readPackage} from './product-package.js';
import {imageFilename} from './images.js';
import {buildBackupFromSnapshot} from './backup.js';
import {createSafetyBackup,inspectBackup} from './restore.js';
import {workerRequest} from './safety-worker-client.js';

const refs={PROD:'productImageId',NW:'nutritionImageId'};
const norm=v=>(v??'').trim().normalize('NFC').toLocaleLowerCase('de');
const masterKeys=['name','brand','variant','pack','category','notes'];
const series=['nutrition','PROD','NW'];
const byVersion=(a,b)=>a.version-b.version;
const same=(a,b)=>equal(a,b);
function describe(rows,hashes){
 const groups=new Map(rows.foods.map(f=>[f.id,{food:f,nutrition:[],PROD:[],NW:[]}]));
 for(const n of rows.nutrients)groups.get(n.foodId)?.nutrition.push(n);
 for(const i of rows.images)if(Object.hasOwn(refs,i.type))groups.get(i.foodId)?.[i.type].push(i);
 return [...groups.values()].map(g=>{
  const f=g.food;
  const master={blsOrigin:f.blsOrigin??null,...Object.fromEntries(masterKeys.map(k=>[k,f[k]??''])),units:f.units??[],
   portionWeightG:f.portionWeightG??null,archived:!!f.archived};
  const signature={master};
  for(const kind of series){
   const rows=g[kind].sort(byVersion),ref=kind==='nutrition'?'nutrientId':refs[kind];
   signature[ref]=rows.findIndex(r=>r.id===f[ref]);
   signature[kind]=rows.map(r=>kind==='nutrition'
    ?{basis:r.basis,values:r.values,additional:r.additional??[],source:r.source??null,extraction:r.extraction??null}
    :{sha:hashes.get(r.id),original:r.originalSha256??null,optimization:r.optimization??null,
      previous:rows.findIndex(image=>image.id===r.previousImageId)});
  }
  return {...g,signature};
 });
}

// Append only a demonstrated continuation. A divergence always needs a separate record.
function extendsHistory(incoming,local){
 if(!same(incoming.signature.master,local.signature.master))return false;
 let extra=false;
 for(const kind of series){
  const a=incoming.signature[kind],b=local.signature[kind];
  if(a.length<b.length||!b.every((v,i)=>same(v,a[i])))return false;
  const ref=kind==='nutrition'?'nutrientId':refs[kind];
  if(incoming.signature[ref]!==local.signature[ref]&&incoming.signature[ref]<b.length)return false;
  if(a.length>b.length)extra=true;
 }
 return extra;
}
function review(incoming,local,before){
 const ids=new Set(['foods','nutrients','images'].flatMap(k=>before[k].map(r=>r.id)));
 return incoming.map((g,i)=>{
  const f=g.food;
  const sameOrigin=l=>!!f.blsOrigin&&same(f.blsOrigin,l.food.blsOrigin);
  const matches=local.filter(l=>norm(l.food.name)===norm(f.name));
  const imageHashes=new Set([...g.signature.PROD,...g.signature.NW].map(r=>r.sha));
  const related=local.filter(l=>norm(l.food.name)!==norm(f.name)&&
   (sameOrigin(l)||l.food.id===f.id||[...l.signature.PROD,...l.signature.NW].some(img=>imageHashes.has(img.sha))));
  const identical=matches.find(l=>same(g.signature,l.signature));
  const collision=[f,...series.flatMap(k=>g[k])].some(r=>ids.has(r.id));
  const sameTitle=matches.filter(l=>['brand','variant','pack'].every(k=>norm(f[k])===norm(l.food[k])));
  const previous=incoming.slice(0,i).filter(l=>sameOrigin(l)||norm(l.food.name)===norm(f.name));
  const labels=[];
  if(identical)labels.push('Identisch · wird übersprungen');
  else if(matches.length){
   labels.push(sameTitle.length?'Möglicher Treffer':'Gleicher Name, andere Marke, Variante oder Packung');
   if(matches.some(l=>!same(l.signature.nutrition,g.signature.nutrition)||l.signature.nutrientId!==g.signature.nutrientId))
    labels.push('Abweichende Nährwerte oder Versionen');
   if(matches.some(l=>Object.entries(refs).some(([k,r])=>!same(g.signature[k],l.signature[k])||g.signature[r]!==l.signature[r])))
    labels.push('Weitere oder andere Bilder');
  }else if(related.length)labels.push('Möglicher Treffer mit anderem Namen');
  else if(!previous.length)labels.push('Neu');
  if(!identical&&local.some(sameOrigin))labels.push('Gleiche BLS-Grundlage · persönliche Varianten prüfen');
  if(previous.length)labels.push('Mehrfach im Paket');
  if(collision)labels.push('Kennung lokal belegt');
  const extend=!identical&&matches.length===1&&extendsHistory(g,matches[0])?matches[0]:null;
  return {g,labels,matches:[...matches,...related],identical,extend,selected:!related.length&&!matches.length&&!collision&&!previous.length};
 });
}
const next=n=>{
 if(!Number.isSafeInteger(n)||n<0||!Number.isSafeInteger(n+1))throw Error('Versionszähler ungültig.');
 return n+1;
};
function prepare(before,reviewed,choices){
 const after={...before};
 for(const k of ['foods','nutrients','images'])after[k]=before[k].slice();
 const settings=new Map(before.settings.map(r=>[r.id,r]));
 const counters=(id,value)=>settings.set(id,{...settings.get(id),id,value});
 let code=settings.get('foodCounter')?.value??0;
 if(before.foods.some(f=>Number(f.code.slice(2))>code))throw Error('Produktzähler inkonsistent.');
 const accepted=[],updated=new Set();
 for(const [i,{g,identical,extend}] of reviewed.entries()){
  const choice=choices[i];
  if(choice==='skip')continue;
  if(identical||!['add','extend'].includes(choice)||choice==='extend'&&!extend||
    accepted.some(sig=>same(sig,g.signature)))throw Error('Unzulässige oder doppelte Auswahl.');
  accepted.push(g.signature);
  const old=choice==='extend'?extend:null;
  if(old&&updated.has(old.food.id))throw Error('Ein Produkt nur einmal ergänzen.');
  if(old)updated.add(old.food.id);
  const now=new Date().toISOString();
  const food=old?{...old.food,updatedAt:now}:{...g.food,id:crypto.randomUUID(),
   code:'LM'+String(code=next(code)).padStart(6,'0'),favorite:false,createdAt:g.food.createdAt??now,updatedAt:now};
  const id=food.id;
  for(const kind of series){
   const nutrition=kind==='nutrition',ref=nutrition?'nutrientId':refs[kind];
   const key=nutrition?'nutrientVersion:'+id:'imageVersion:'+id+':'+kind;
   const existing=old?.[kind]??[];
   let high=settings.get(key)?.value??0;
   if(!Number.isSafeInteger(high)||high<0)throw Error('Versionszähler nicht prüfbar.');
   const map=new Map();
   for(const [idx,r] of g[kind].entries()){
    const prior=existing[idx];
    if(prior){
     if(!Number.isSafeInteger(prior.version)||prior.version<1)throw Error('Lokale Version ungültig.');
     high=Math.max(high,prior.version);
     map.set(r.id,prior.id);
     continue;
    }
    const row={...r,id:crypto.randomUUID(),foodId:id,version:Math.max(next(high),r.version),createdAt:r.createdAt??now};
    high=row.version;
    map.set(r.id,row.id);
    if(nutrition)after.nutrients.push(row);
    else{
     row.previousImageId=r.previousImageId==null?null:map.get(r.previousImageId);
     if(r.previousImageId!=null&&!row.previousImageId)throw Error('Bildvorgänger fehlt.');
     row.filename=imageFilename(food,row,row.version);
     row.originalName=row.filename;
     after.images.push(row);
    }
   }
   food[ref]=map.get(g.food[ref])??null;
   if(g[kind].length>existing.length)counters(key,high);
  }
  const current=g.nutrition[g.signature.nutrientId];
  food.basis=current.basis;
  food.additional=current.additional??[];
  if(old)after.foods[after.foods.indexOf(old.food)]=food;
  else after.foods.push(food);
 }
 if(!accepted.length)throw Error('Keine Produkte ausgewählt.');
 if(code!==(settings.get('foodCounter')?.value??0))counters('foodCounter',code);
 after.settings=Array.from(settings.values());
 return after;
}

// Keep the checked package and baseline private. Only decisions cross the UI boundary.
export async function inspectProducts(db,file){
 const {rows,hashes}=await readPackage(file);
 const safety=await createSafetyBackup(db);
 const {before,revision,generation}=safety;
 const localHashes=new Map();
 for(const r of before.images)if(Object.hasOwn(refs,r.type))localHashes.set(r.id,await digest(await r.blob.arrayBuffer()));
 const reviewed=review(describe(rows,hashes),describe(before,localHashes),before);
 const details=g=>({name:[g.food.name,g.food.brand,g.food.variant,g.food.pack].filter(Boolean).join(' · '),
  code:g.food.code,archived:!!g.food.archived,versions:g.nutrition.length,
  pictures:[...g.PROD,...g.NW].map(({type,version,blob})=>({type,version,blob})),
  notes:g.food.notes,current:g.nutrition[g.signature.nutrientId],category:g.food.category});
 let busy=false;
 return {
  entries:structuredClone(reviewed.map(({g,matches,labels,selected,identical,extend})=>({
   product:details(g),matches:matches.map(details),labels,selected,identical:!!identical,extend:extend?.food.code
  }))),
  safety:{blob:safety.blob,name:safety.name},
  async commit(choices,confirmed){
   if(busy||confirmed!==true)throw Error('Externe Sicherung und Auswahl bestätigen.');
   busy=true;
   const after=prepare(before,reviewed,choices);
   // A successful import must still fit a complete, restorable format-1 ZIP.
   const check=await buildBackupFromSnapshot(after,db.version);
   await inspectBackup(db,check.blob);
   await workerRequest({operation:'exchange',generation,revision,before,after});
  }
 };
}
