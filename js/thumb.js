import {showImagePreview} from './images.js';

export function thumbnail(parent,db,id,label,blob){
 const tile=document.createElement('button');
 tile.type='button';
 tile.className='thumb';
 tile.textContent='◇';
 tile.disabled=true;
 tile.setAttribute('aria-label','Kein Bild: '+label);
 parent.append(tile);
 function draw(source){
  if(!(source instanceof Blob))return;
  const image=new Image(),url=URL.createObjectURL(source);
  image.alt=label;
  image.onload=()=>{
   URL.revokeObjectURL(url);
   tile.replaceChildren(image);
   tile.disabled=false;
   tile.setAttribute('aria-label',label+' vergrößern');
   tile.onclick=()=>showImagePreview(source,label,tile);
  };
  image.onerror=()=>URL.revokeObjectURL(url);
  image.src=url;
 }
 if(blob)draw(blob);
 else if(id){
  const read=db.transaction('images').objectStore('images').get(id);
  read.onsuccess=()=>draw(read.result?.blob);
 }
 return tile;
}
