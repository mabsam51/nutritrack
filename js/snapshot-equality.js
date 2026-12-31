const chunkSize=1024*1024;

export function equal(left,right,reader){
 if(Object.is(left,right))return true;
 if(left instanceof Blob||right instanceof Blob){
  if(!(left instanceof Blob&&right instanceof Blob)||left.type!==right.type||left.size!==right.size)return false;
  if(left instanceof File||right instanceof File){
   if(!(left instanceof File&&right instanceof File)||left.name!==right.name||left.lastModified!==right.lastModified)return false;
  }
  for(let offset=0;offset<left.size;offset+=chunkSize){
   function part(blob,side){
    try{return new Uint8Array(reader.readAsArrayBuffer(blob.slice(offset,offset+chunkSize)))}
    catch(e){throw Error(side+' @'+offset+' '+e.message)}
   }
   const a=part(left,'Ist');
   const b=part(right,'Soll');
   if(a.some((value,i)=>value!==b[i]))return false;
  }
  return true;
 }
 if(!left||!right||typeof left!=='object'||typeof right!=='object')return false;
 if(Object.getPrototypeOf(left)!==Object.getPrototypeOf(right))return false;
 if(Array.isArray(left)){
  return left.length===right.length&&Object.keys(left).length===Object.keys(right).length&&
   Object.keys(left).every(key=>Object.hasOwn(right,key)&&equal(left[key],right[key],reader));
 }
 if(Object.getPrototypeOf(left)!==Object.prototype)return false;
 const keys=Object.keys(left);
 return keys.length===Object.keys(right).length&&keys.every(key=>Object.hasOwn(right,key)&&equal(left[key],right[key],reader));
}
