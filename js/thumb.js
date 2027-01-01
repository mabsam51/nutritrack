import {showImagePreview} from './images.js';

function readCurrentProductImage(db,foodId,draw){
 const tx=db.transaction(['foods','images'],'readonly');
 const food=tx.objectStore('foods').get(foodId);
 food.onsuccess=()=>{
  const id=food.result?.productImageId;
  if(typeof id!=='string'||!id.trim())return;
  const image=tx.objectStore('images').get(id);
  image.onsuccess=()=>{
   const row=image.result;
   if(row?.foodId===foodId&&row.type==='PROD'&&row.blob instanceof Blob&&row.blob.type.startsWith('image/')){
    draw(row.blob);
   }
  };
 };
}

export function blsPlaceholder(parent,version='4.0',{prepend=false}={}){
 const badge=document.createElement('span');
 badge.className='bls-placeholder';
 badge.setAttribute('role','img');
 badge.setAttribute('aria-label','BLS '+version+' – kein Produktbild');
 const title=document.createElement('b'),edition=document.createElement('span');
 title.textContent='BLS';edition.textContent=version;
 badge.append(title,edition);
 if(prepend)parent.prepend(badge);else parent.append(badge);
 return badge;
}

export function thumbnail(parent,db,id,label,blob,{currentFoodId,blsVersion}={}){
 const current=typeof currentFoodId==='string'&&Boolean(currentFoodId.trim());
 const imageLabel=current?'Aktuelle Produktvorschau: '+label:label;
 const tile=document.createElement('button');
 tile.type='button';
 tile.className='thumb';
 if(blsVersion)blsPlaceholder(tile,blsVersion);else tile.textContent='◇';
 tile.disabled=true;
 tile.setAttribute('aria-label',(blsVersion?'BLS '+blsVersion+' – kein Bild: ':'Kein Bild: ')+label);
 parent.append(tile);
 function draw(source){
  if(!(source instanceof Blob))return;
  const image=new Image(),url=URL.createObjectURL(source);
  image.alt=imageLabel;
  image.onload=()=>{
   URL.revokeObjectURL(url);
   tile.replaceChildren(image);
   if(current){
    const badge=document.createElement('small');
    badge.className='muted';
    badge.textContent='Aktuelle Produktvorschau · ';
    tile.after(badge);
   }
   tile.disabled=false;
   tile.setAttribute('aria-label',imageLabel+' vergrößern');
   tile.onclick=()=>showImagePreview(source,imageLabel,tile);
  };
  image.onerror=()=>URL.revokeObjectURL(url);
  image.src=url;
 }
 if(blob)draw(blob);
 else if(id){
  const read=db.transaction('images').objectStore('images').get(id);
  read.onsuccess=()=>draw(read.result?.blob);
 }else if(current)readCurrentProductImage(db,currentFoodId,draw);
 return tile;
}
