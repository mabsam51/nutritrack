import {mealPhotoType} from './estimated-meal-data.js';
import {thumbnail} from './thumb.js';
import {imageFilename} from './images.js';
import {preparePicture,readOptimization,detectImageMime} from './image-optimization.js';
import {parseQuantity,readDiaryStore} from './diary-data.js';
import {favorites,uuid,vesselTypes,saveCategory,requireThat} from './kitchen-data.js';

export const fmt=n=>n==null?'unbekannt':n.toLocaleString('de-DE',{maximumFractionDigits:2});
export function add(host,tag,title){
 const el=document.createElement(tag);
 if(title!=null)el.textContent=title;
 host.append(el);
 return el;
}
export function action(host,title,fn){
 const b=add(host,'button',title);
 b.type='button';
 b.onclick=fn;
 return b;
}
export function field(host,title,value='',type='text',change){
 const label=add(host,'label',title+' ');
 const el=add(label,Array.isArray(type)?'select':type==='textarea'?'textarea':'input');
 el.setAttribute('aria-label',title);
 if(Array.isArray(type)){
  for(const [id,name] of type)add(el,'option',name).value=id;
 }else if(type!=='textarea'){
  if(type==='decimal')el.inputMode=type;
  else el.type=type;
 }
 if(type==='checkbox')el.checked=value;
 else el.value=value??'';
 if(change)el.oninput=()=>change(type==='checkbox'?el.checked:el.value);
 return el;
}
export function vesselOptions(rows){
 return [['','Ohne Gefäß'],...rows.filter(x=>x.kind==='vessel').sort(favorites)
  .map(x=>[x.id,(x.favorite?'★ ':'')+x.name+' · '+fmt(x.tare)+' g'])];
}
export function protect(nav,host,dirty,busy){
 const unload=e=>{if(host.isConnected&&(dirty()||busy())){e.preventDefault();e.returnValue='';}};
 window.addEventListener('beforeunload',unload);
 const clear=()=>{window.removeEventListener('beforeunload',unload);nav.guard(null);};
 nav.guard(next=>{
  if(busy()||dirty()&&!confirm('Ungespeicherte Änderungen verwerfen?'))return;
  clear();next?.();
 });
 return clear;
}
export function photoPicker(host,db,row,type,changed,busy){
 const box=add(host,'section');box.className='image-slot';
 const single=type===mealPhotoType;
 const label=single?'Mahlzeitenfoto':type==='GEF'?'Gefäßfoto':'Gerichtsfoto';
 add(box,'h3',label);
 const preview=add(box,'div'),info=add(box,'p');
 let pending=null;
 function render(){preview.replaceChildren();thumbnail(preview,db,row.photoId,label,pending?.blob);}
 function choose(id){pending=null;row.photoId=id;render();changed();}
 render();
 for(const capture of [false,true]){
  const input=add(box,'input');input.type='file';input.hidden=true;input.accept='image/*';
  if(capture)input.setAttribute('capture','environment');
  action(box,capture?'Foto aufnehmen':'Bild auswählen',()=>input.click());
  input.onchange=async()=>{
   const file=input.files[0];input.value='';
   if(!file)return;
   busy(true);info.textContent='Bild wird vorbereitet …';
   try{
    requireThat(file.size>0&&file.size<=30*1024*1024,'Bitte ein Bild bis 30 MB wählen.');
    const mime=await detectImageMime(file),source=file.slice(0,file.size,mime);
    const probe=new Image(),url=URL.createObjectURL(source);
    let result;
    try{
     probe.src=url;await probe.decode();
     result=await preparePicture(source,probe,await readOptimization(db),'PROD',new AbortController().signal);
    }finally{URL.revokeObjectURL(url);}
    const blob=result.blob??source;
    const history=single?[]:(await readDiaryStore(db,'images')).filter(i=>i.type===type&&i.ownerId===row.id).sort((a,b)=>b.version-a.version);
    const version=(history[0]?.version??0)+1;
    const ownerName=row.name.trim()||'Entwurf';
    const photo={...result,blob,id:uuid(),ownerId:row.id,ownerName,type,version,createdAt:new Date().toISOString(),
     previousImageId:history[0]?.id??null,mime:blob.type,size:blob.size,originalName:file.name};
    delete photo.skipReason;
    if(!photo.originalSha256)delete photo.originalSha256;
    photo.filename=imageFilename({code:row.id,name:ownerName},photo,version);
    pending=photo;
    info.textContent=result.blob?'Bild optimiert.':'Original übernommen.';
    render();changed();
   }catch(e){info.textContent='Bild konnte nicht übernommen werden. '+e.message;}
   finally{busy(false);}
  };
 }
 action(box,single?'Mahlzeitenfoto entfernen':'Bildzuordnung entfernen',()=>choose(null));
 if(single)return {current:()=>pending};
 const history=add(box,'details');add(history,'summary','Bildhistorie');
 history.ontoggle=()=>{
  if(!history.open)return;
  history.querySelector('div')?.remove();
  const list=add(history,'div');
  for(const id of [...row.photos].reverse()){
   thumbnail(list,db,id,label);
   action(list,'Als aktuelles Bild wählen',()=>choose(id));
  }
 };
 return {current:()=>pending,accept:photo=>{
  if(photo){row.photos.push(photo.id);if(photo===pending){pending=null;row.photoId=photo.id;}}
 }};
}

export async function categories(panel,db,nav,kind='vessel'){
 const vessel=kind==='vessel',title=vessel?'Küchengefäße':'Rezeptkategorien';
 const host=add(panel,'div');host.className='kitchen';
 async function list(){
  const rows=(await readDiaryStore(db,'categories')).filter(x=>x.kind===kind).sort(favorites);
  host.oninput=null;host.replaceChildren();add(host,'h2',title);
  action(host,vessel?'+ Gefäß':'+ Kategorie',()=>edit({id:uuid(),revision:null,name:'',kind,
   ...vessel?{favorite:false,type:'',note:'',tare:'',photos:[],photoId:null}:{}}));
  const search=field(host,'Suchen','','search'),items=add(host,'div');
  search.oninput=()=>{
   items.replaceChildren();
   for(const row of rows.filter(r=>r.name.toLowerCase().includes(search.value.toLowerCase()))){
    const card=add(items,'article');card.className='food-card';
    if(vessel)thumbnail(card,db,row.photoId,row.name);
    add(card,'strong',(row.favorite?'★ ':'')+row.name+(vessel?' · '+fmt(row.tare)+' g':''));
    if(vessel)add(card,'p',[row.type,row.note].filter(Boolean).join(' · '));
    action(card,'Bearbeiten',()=>edit(row));
    action(card,'Löschen',()=>nav.visit({page:'menu',view:'resetKitchen',id:row.id})).className='danger-action';
   }
  };
  search.oninput();
 }
 function edit(original){
  const row=structuredClone(original);
  host.replaceChildren();add(host,'h2',title);
  let dirty=false,busy=false;
  const clear=protect(nav,host,()=>dirty,()=>busy);
  const mark=()=>{dirty=true;};
  const block=value=>{busy=host.inert=value;};
  field(host,'Bezeichnung',row.name,'text',v=>row.name=v);
  host.oninput=mark;
  let photo;
  if(vessel){
   field(host,'Leergewicht (g)',row.tare,'decimal',v=>row.tare=v);
   field(host,'Gefäßart',row.type,vesselTypes.map(v=>[v,v||'Keine Angabe']),v=>row.type=v);
   field(host,'Favorit',row.favorite,'checkbox',v=>row.favorite=v);
   field(host,'Notizen',row.note,'textarea',v=>row.note=v);
   photo=photoPicker(host,db,row,'GEF',mark,block);
  }
  const msg=add(host,'p');msg.setAttribute('role','alert');
  action(host,'Speichern',async()=>{
   if(busy)return;
   block(true);
   try{
    requireThat(row.name.trim(),'Bitte eine Bezeichnung eingeben.');
    await saveCategory(db,vessel?{...row,tare:parseQuantity(row.tare)}:row,photo?.current());
    clear();await list();
   }catch(e){msg.textContent=e.message;}finally{block(false);}
  });
  action(host,'Abbrechen',()=>{if(!dirty||confirm('Änderungen verwerfen?')){clear();list();}});
 }
 await list();
}
