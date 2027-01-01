import {definition} from './anker.js';
import {equal} from './snapshot-equality.js';
export const pin='5ef235e66ce1a82f86f2d648629bd15a8eeeffc6206552fbb1cdd12f8d1657c2';
export const isBLS=s=>s?.kind==='bls-v1'||Object.hasOwn(s??{},'origin');
export function check(ok,msg){if(!ok)throw Error(msg)}
export const sha=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),v=>v.toString(16).padStart(2,'0')).join('');
// UI projection only: the complete verified source and historical calculation stay unchanged.
const additionalCodes=new Set(Object.values(definition.mapping));
const catalogAdditionalKeys=new Set(definition.components
 .filter(([,code])=>!additionalCodes.has(code))
 .map(([,code,name,,unit])=>JSON.stringify([(name+' ['+code+']').trim().toLowerCase(),unit.trim()])));
export const isBLSAdditionalKey=key=>catalogAdditionalKeys.has(key);
export const isBLSAdditional=({name,unit})=>typeof name==='string'&&typeof unit==='string'&&
 isBLSAdditionalKey(JSON.stringify([name.trim().toLowerCase(),unit.trim()]));
export function make(row,schema=definition){
 check(equal(schema,definition)&&verifiedRow(row),'Ungeprüfte Zeile');
 const keys=Object.entries(schema.mapping),values={},additional=[];
 schema.components.forEach(([,code,name,,unit],i)=>{
  const key=keys.find(([,c])=>c===code)?.[0],value=row.values[i];
  if(key)values[key]=value;
  else additional.push({name:name+' ['+code+']',unit,value});
 });
 return {kind:'bls-v1',name:row.name,basis:{type:'100g',grams:null},units:[],portionWeightG:null,values,additional,
  origin:{source:'BLS',version:schema.version,schema:schema.schema,manifest:pin,archive:schema.source,license:schema.license,row:structuredClone(row)}};
}
export function validBLS(s){
 try{return equal(s,make(s.origin.row))}catch{return false}
}
const normalize=s=>s.toLocaleLowerCase('de').replaceAll('ä','ae').replaceAll('ö','oe').replaceAll('ü','ue').replaceAll('ß','ss');
export function group(d,offset,index){
 check(d.version==='4.0'&&d.schema===1,'Falsche Katalogversion');
 check(d.offset===offset&&Array.isArray(d.rows)&&d.rows.length===Math.min(32,7140-offset),'Detailstruktur');
 for(const [j,r] of d.rows.entries()){
  check(equal([r.code,r.name],index[offset+j])&&[r.raw,r.values,r.origins,r.refs].every(a=>Array.isArray(a)&&a.length===138),'Zeilenstruktur');
  r.values.forEach((n,i)=>{
   const key=definition.components[i][1];
   check(n===null?Object.hasOwn(r.qual,key)&&r.raw[i]===null&&[null,'-','TR','<LOD','<LOQ','<LOD or <LOQ'].includes(r.qual[key]):
   Number.isFinite(n)&&typeof r.raw[i]==='string'&&Number(r.raw[i])===n&&!Object.hasOwn(r.qual,key),'Komponentenwert');
  });
 }
 return d;
}
export async function connect(base){
 async function load(path,hash,bytes){
  const res=await fetch(base+path,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',signal:AbortSignal.timeout(6000)});
  check(res.ok,'HTTP '+res.status);
  const a=await res.arrayBuffer();check(a.byteLength===bytes&&await sha(a)===hash,'Integritätsfehler');
  return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(a));
 }
 const m=await load('manifest.json',pin,27255);
 check(m.schema===1&&m.version==='4.0'&&m.source===definition.source,'Falsches Manifest');
 const get=path=>load(path,m.files[path].sha256,m.files[path].bytes);
 const index=await get('index.json');
 check(index.length===7140&&new Set(index.map(r=>r[0])).size===7140,'Indexfehler');
 const terms=index.map(([code,name])=>normalize(code+' '+name));
 let schema;
 return {index,find(q){
  const words=normalize(q.trim()).split(/\s+/);
  return index.filter((_,i)=>words.every(k=>terms[i].includes(k)));
 },async detail(code,batch=new Map()){
  const i=index.findIndex(r=>r[0]===code);check(i>=0,'Unbekannter BLS-Code');
  schema??=get('schema.json');check(equal(await schema,definition),'Definitionen');
  const file='d'+String(Math.floor(i/32)).padStart(3,'0')+'.json';
  if(!batch.has(file))batch.set(file,get(file));
  const d=group(await batch.get(file),i-i%32,index);
  return d.rows[i%32];
 }};
}
import {catalog} from './anker.js';
const records=atob(catalog),encoder=new TextEncoder();
const expected=code=>{
 check(typeof code==='string'&&/^[A-Z0-9]{7}$/.test(code),'BLS-Kennung');
 let low=0,high=7140;
 while(low<high){
  const i=(low+high)>>1,start=i*39,c=records.slice(start,start+7);
  if(c===code)return records.slice(start+7,start+39);
  if(c<code)low=i+1;else high=i;
 }
 throw Error('Unbekannter BLS-Code');
};
import {sha256} from '../vendor/noble/sha2.js';
const trusted=new Map([['4.0/s1',{pin,definition,expected}]]);
function verifiedRow(row){
 const source=trusted.get(definition.version+'/s'+definition.schema);
 if(!source || source.pin!==pin)return false;
 const bytes=encoder.encode('BLS/4.0/s1\n'+JSON.stringify(row));
 return String.fromCharCode(...sha256(bytes))===source.expected(row.code);
}
export async function prove(row){
 check(verifiedRow(row),'BLS-Quelldaten abweichend');
 return make(row);
}
export function forget(){}
export function verifyTree(data,version=8){
 function inspect(obj){
  if(!obj||typeof obj!=='object'||obj instanceof Blob)return;
  if(Object.hasOwn(obj,'blsOrigin'))check(version===8&&validBLS(obj.blsOrigin),'Ungültige Produktherkunft');
  if(obj.kind==='bls-v1'||obj.origin?.source==='BLS'){
   check(version===8&&validBLS(obj),'Abweichende BLS-Grundlage');
   return;
  }
  for(const key in obj)if(Object.hasOwn(obj,key)&&key!=='blsOrigin')inspect(obj[key]);
 }
 inspect(data);
}
