// Die Namen vor der Normalisierung durch JSZip prüfen. Keine Mehrdeutigkeit
// durch Schatteneinträge, andere lokale Dateinamen oder ZIP64-Erweiterungen.
function requireZip(ok,message='ZIP-Verzeichnis ungültig oder nicht unterstützt.'){
 if(!ok)throw Error(message);
}
export function directory(raw,limit){
 const v=new DataView(raw.buffer,raw.byteOffset,raw.byteLength);
 const u=i=>v.getUint16(i,true),n=i=>v.getUint32(i,true);
 let end=raw.length-22;
 while(end>=0&&end>=raw.length-65557&&!(n(end)===0x06054b50&&end+22+u(end+20)===raw.length))end--;
 requireZip(end>=0&&end>=raw.length-65557);
 const count=u(end+10),start=n(end+16);
 requireZip(!u(end+4)&&!u(end+6)&&u(end+8)===count&&count>0&&count<65535&&start+n(end+12)===end,
  'Nur einteilige Standard-ZIP ohne ZIP64 mit höchstens 65.534 Einträgen unterstützt.');
 function extra(i,len){
  const next=i+len;
  while(i<next){requireZip(i+4<=next&&u(i)!==1&&u(i)!==0x7075);i+=4+u(i+2)}
  requireZip(i===next);
 }
 const entries=new Map(),parts=[],decoder=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true});
 let pos=start,total=0;
 for(let j=0;j<count;j++){
  requireZip(pos+46<=end&&n(pos)===0x02014b50&&!u(pos+34));
  const len=u(pos+28),ext=u(pos+30),next=pos+46+len+ext+u(pos+32);
  const local=n(pos+42),flags=u(pos+8),method=u(pos+10),packed=n(pos+20),size=n(pos+24);
  requireZip(next<=end&&!(flags&~0x80e)&&[0,8].includes(method)&&(method||packed===size));
  const name=decoder.decode(raw.subarray(pos+46,pos+46+len));
  requireZip(/^[a-zA-Z0-9._-]+(?:\/[a-zA-Z0-9._-]+)*\/?$/.test(name)&&!name.split('/').some(s=>s==='.'||s==='..')&&!entries.has(name),'Unsicherer oder doppelter ZIP-Pfad.');
  requireZip(!name.endsWith('/')||(!size&&['nt2/','nt2/stores/','data/','images/','images/products/','images/nutrition/','images/imports/','images/other/'].includes(name)));
  extra(pos+46+len,ext);
  requireZip(local+30+len<=start&&n(local)===0x04034b50&&u(local+6)===flags&&u(local+8)===method&&u(local+26)===len);
  requireZip(decoder.decode(raw.subarray(local+30,local+30+len))===name);
  let stop=local+30+len+u(local+28)+packed;
  requireZip(stop<=start);extra(local+30+len,u(local+28));
  const crc=n(pos+16);
  if(flags&8){
   if(n(stop)===0x08074b50)stop+=4;
   requireZip(stop+12<=start&&n(stop)===crc&&n(stop+4)===packed&&n(stop+8)===size);stop+=12;
  }else requireZip(n(local+14)===crc&&n(local+18)===packed&&n(local+22)===size);
  total+=size;requireZip(total<=limit,'Entpackte Daten größer als 512 MiB');
  entries.set(name,{size,crc});parts.push([local,stop]);pos=next;
 }
 requireZip(pos===end);
 let offset=0;
 for(const [a,b] of parts.sort((p,q)=>p[0]-q[0])){requireZip(a===offset);offset=b}
 requireZip(offset===start);
 return entries;
}
const table=Uint32Array.from({length:256},(_,c)=>{
 for(let bit=0;bit<8;bit++)c=(c>>>1)^((c&1)?0xedb88320:0);
 return c;
});
export async function verifyZip(zip,entries){
 requireZip(Object.keys(zip.files).length===entries.size);
 for(const [path,{size,crc}] of entries){
  const f=zip.files[path];requireZip(f&&f.dir===path.endsWith('/'));
  if(f.dir){requireZip(!crc);continue}
  await new Promise((ok,no)=>{
   let length=0,c=-1;
   const stream=f.internalStream('uint8array');
   stream.on('data',bytes=>{
    length+=bytes.length;
    if(length>size){stream.pause();no(Error('ZIP-Größenangabe überschritten.'));return}
    for(let i=0;i<bytes.length;i++)c=table[(c^bytes[i])&255]^(c>>>8);
   }).on('error',no).on('end',()=>length===size&&((~c)>>>0)===crc?ok():no(Error('ZIP-Größe oder CRC32 fehlerhaft.'))).resume();
  });
 }
}
