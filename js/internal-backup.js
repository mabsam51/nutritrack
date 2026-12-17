import {backupLimit,zipEngine} from './backup.js';

const format='NutriTrackInterneSicherungen';
const fail=()=>{throw Error('Interne Sicherungen sind nicht vollständig und verlustfrei prüfbar.');};
const simple=value=>value===null||typeof value==='boolean'||typeof value==='string'||
 typeof value==='number'&&Number.isFinite(value)&&!Object.is(value,-0);

export async function createInternalBackup(rows,environment){
 if(rows.some(row=>typeof row.id!=='string'))fail();
 const Zip=await zipEngine(),zip=new Zip();
 const files=[];
 const seen=new Set();
 let total=0;
 function encode(value){
  if(simple(value))return ['value',value];
  if(!value||typeof value!=='object'||seen.has(value))fail();
  seen.add(value);
  if(value instanceof Blob){
   const path='binary/'+files.length+'.bin';
   total+=value.size;
   if(total>backupLimit)fail();
   files.push({path,blob:value});
   return value instanceof File?
    ['file',path,value.name,value.type,value.lastModified,value.size]:
    ['blob',path,value.type,value.size];
  }
  let result;
  if(Array.isArray(value)&&Object.keys(value).length===value.length&&
   Object.keys(value).every((key,index)=>key===String(index)))result=['array',value.map(encode)];
  else if(Object.getPrototypeOf(value)===Object.prototype)
   result=['object',Object.entries(value).map(([key,item])=>[key,encode(item)])];
  else fail();
  return result;
 }
 const payload=encode(rows);
 const manifest=JSON.stringify({format,formatVersion:1,environment,createdAt:new Date().toISOString(),payload});
 if(total+new TextEncoder().encode(manifest).byteLength>backupLimit)fail();
 zip.file('manifest.json',manifest,{createFolders:false});
 for(const {path,blob} of files)zip.file(path,blob,{createFolders:false});
 const blob=await zip.generateAsync({type:'blob',mimeType:'application/zip',streamFiles:true,compression:'STORE'});
 if(blob.size>backupLimit)fail();
 return {blob,name:format+'_'+environment+'_'+new Date().toISOString().replaceAll(':','-')+'.zip'};
}

export async function inspectInternalBackup(blob,environment){
 if(!blob.size||blob.size>backupLimit)fail();
 const Zip=await zipEngine(),bytes=await blob.arrayBuffer();
 const zip=await Zip.loadAsync(bytes);
 let total=0;
 for(const entry of Object.values(zip.files)){
  const size=entry._data?.uncompressedSize;
  if(entry.dir||entry.unsafeOriginalName!==entry.name||!Number.isSafeInteger(size)||size<0)fail();
  total+=size;
  if(total>backupLimit)fail();
 }
 const checked=await Zip.loadAsync(bytes,{checkCRC32:true});
 const manifest=JSON.parse(await checked.file('manifest.json').async('string'));
 if(manifest.format!==format||manifest.formatVersion!==1||manifest.environment!==environment)fail();
 const used=new Set(['manifest.json']);
 async function decode(node){
  if(!Array.isArray(node))fail();
  const [type,data]=node;
  if(type==='value'&&simple(data))return data;
  if(type==='array'&&Array.isArray(data)){
   const list=[];
   for(const item of data)list.push(await decode(item));
   return list;
  }
  if(type==='object'&&Array.isArray(data)){
   const entries=new Map();
   for(const [key,value] of data){
    if(typeof key!=='string'||entries.has(key))fail();
    entries.set(key,await decode(value));
   }
   return Object.fromEntries(entries);
  }
  if(!['blob','file'].includes(type)||!/^binary\/\d+\.bin$/.test(data)||used.has(data))fail();
  used.add(data);
  const bytes=await checked.file(data)?.async('uint8array');
  const size=node.at(-1);
  if(!bytes||size!==bytes.length)fail();
  return type==='blob'?new Blob([bytes],{type:node[2]}):
   new File([bytes],node[2],{type:node[3],lastModified:node[4]});
 }
 const rows=await decode(manifest.payload);
 if(!Array.isArray(rows)||used.size!==Object.keys(checked.files).length)fail();
 return rows;
}
